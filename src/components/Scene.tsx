import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { createEffects } from './Effects';
import { UI } from './UI';
import { setupEventHandlers } from '../events';
import { sound } from '../sound';

// Two layouts:
// - Full (window at least COMPACT_WIDTH wide): a 16:9 screen with the whole video, scaled to fit.
// - Compact (narrower, i.e. phones): no video, text and buttons centered on a screen that follows
//   the window's shape. A video would be illegible that small.
// Both keep the same black margin on every edge (room for the mouse tilt).
const COMPACT_WIDTH = 768; // CSS px
const MARGIN = 0.04; // of the smaller viewport side, on every edge
const MIN_ASPECT = 9 / 21; // compact screens never get taller than this
const VIDEO_ASPECT = 16 / 9;

const isCompact = () => window.innerWidth < COMPACT_WIDTH;

const calculateDimensions = () => {
  const margin = Math.min(window.innerWidth, window.innerHeight) * MARGIN * 2;
  const availWidth = window.innerWidth - margin;
  const availHeight = window.innerHeight - margin;
  const aspect = isCompact() ? Math.min(Math.max(availWidth / availHeight, MIN_ASPECT), VIDEO_ASPECT) : VIDEO_ASPECT;
  const width = Math.min(availWidth, availHeight * aspect);
  return { width, height: width / aspect };
};

// Center the canvas element within the viewport
const updateCanvasPosition = (canvas: HTMLElement) => {
  const { width, height } = calculateDimensions();

  // Apply centering styles
  canvas.style.position = 'absolute';
  canvas.style.left = '50%';
  canvas.style.top = '50%';
  canvas.style.transform = 'translate(-50%, -50%)';
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
};

// The CRT effects work in render pixels (3px scanlines and mask, per-pixel grain). Keep a render
// pixel about one CSS pixel, the same physical size everywhere, and never let the browser stretch
// the canvas by an uneven amount: 2x displays render at CSS resolution and are stretched 2x;
// 125%/150% displays render at native resolution with no stretch. Phones (2.5x and up) render at
// half native resolution, stretched 2x: a 3x stretch leaves too few pixels for small text.
const pixelRatio = () => {
  const dpr = window.devicePixelRatio || 1;
  const stretch = dpr >= 2.5 ? 2 : Math.max(1, Math.floor(dpr));
  return dpr / stretch;
};

const VIDEO_TIMEOUT = 6; // seconds; show the links even if the video is slow or fails

// Main Scene Component
const Scene: React.FC = () => {
  // Reference to the DOM element that will contain the Three.js canvas
  const mountRef = useRef<HTMLDivElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    // Early return if mount point is not available
    if (!mountRef.current) return;
    const mount = mountRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialize Three.js WebGL renderer with antialiasing and transparency
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    // Calculate initial render dimensions
    const { width: renderWidth, height: renderHeight } = calculateDimensions();
    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(renderWidth, renderHeight);

    // Attach renderer canvas to the DOM
    mount.appendChild(renderer.domElement);

    // Video setup. It only loads once the full layout is shown, so phones never download it.
    const video = document.createElement('video');
    const ensureVideo = () => {
      if (!video.getAttribute('src')) video.src = '/BG.mp4';
    };
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.crossOrigin = 'anonymous';
    video.preload = 'auto';

    // Attempt to play the video with error handling
    const playVideo = () => {
      video.play().catch(err => console.warn('Video playback failed:', err));
    };

    let videoReady = false;
    video.oncanplaythrough = () => {
      videoReady = true;
      playVideo();
    };
    video.onerror = () => console.warn('Background video failed to load');
    // The shader crops the video to cover the screen at any shape
    video.onloadedmetadata = () => {
      if (video.videoHeight) material.uniforms.u_videoAspect.value = video.videoWidth / video.videoHeight;
    };

    // Fraction of the video buffered, for the boot load bar
    const loadProgress = () => {
      if (videoReady) return 1;
      if (!video.duration || !video.buffered.length) return 0;
      return video.buffered.end(video.buffered.length - 1) / video.duration;
    };

    // Create Three.js video texture
    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.generateMipmaps = false;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Initialize UI system and effects
    const ui = new UI();
    const effects = createEffects(videoTexture, ui) as THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
    const material = effects.material;
    // Shader effects and the UI canvas work in pixels of the drawing buffer
    const syncResolution = () => {
      const buffer = renderer.getDrawingBufferSize(material.uniforms.u_resolution.value);
      material.uniforms.u_aspect.value = buffer.x / buffer.y;
      ui.setResolution(buffer.x, buffer.y, isCompact());
      if (!isCompact()) ensureVideo();
    };
    syncResolution();
    scene.add(effects);

    // Setup event handlers for user interactions
    const events = setupEventHandlers(renderer, ui, material, reducedMotion);

    updateCanvasPosition(renderer.domElement);

    // Window Resize Handler
    const handleResize = () => {
      const { width, height } = calculateDimensions();
      // Pixel ratio can change when the window moves to another monitor
      renderer.setPixelRatio(pixelRatio());
      renderer.setSize(width, height);
      syncResolution();
      updateCanvasPosition(renderer.domElement);
    };

    // Register resize event listener
    window.addEventListener('resize', handleResize);

    // Initialize Three.js clock for animation timing
    const clock = new THREE.Clock();
    let frameId = 0;

    // Animation Loop
    let lastPhase = ui.phase;
    const animate = () => {
      const t = clock.getElapsedTime();
      const u = material.uniforms;
      u.u_time.value = t;

      // Boot: power-on line, then the video fades in once the boot screen finishes loading.
      // It fades out again (and pauses) whenever the window narrows into the compact layout.
      const compact = ui.compact;
      u.u_power.value = reducedMotion ? 1 : Math.min(t / 0.5, 1);
      const videoTarget = !compact && videoReady && ui.lockedAt !== null ? 1 : 0;
      u.u_videoFade.value = reducedMotion ? videoTarget : u.u_videoFade.value + (videoTarget - u.u_videoFade.value) * 0.05;

      // Play only while visible; attempt to resume if the browser paused it
      if (compact && !video.paused && u.u_videoFade.value < 0.01) video.pause();
      if (!compact && videoReady && video.paused) playVideo();

      const hovers = events.update();
      const signalOk = compact || videoReady || t > VIDEO_TIMEOUT;
      ui.update(t, signalOk ? 1 : loadProgress(), signalOk, hovers, reducedMotion);

      // Glitch cut from the boot screen to the main screen
      if (ui.phase !== lastPhase) {
        lastPhase = ui.phase;
        if (!reducedMotion) u.u_glitch.value = 0.4; // subtle cut into the main screen
        sound.blip(220, 0.25, 0.06);
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup Function
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      mount.removeChild(renderer.domElement);

      video.pause();
      video.removeAttribute('src');
      video.load();
      videoTexture.dispose();
      ui.texture.dispose();
      material.dispose();
      effects.geometry.dispose();
      renderer.dispose();

      events.cleanup();
    };
  }, []);

  return (
    <>
      <div ref={mountRef} />
      <button className="sound-toggle" onClick={() => setSoundOn(sound.toggle())} aria-pressed={soundOn}>
        [ sound: {soundOn ? 'on' : 'off'} ]
      </button>
    </>
  );
};

export default Scene;
