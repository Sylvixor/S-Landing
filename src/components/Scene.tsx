import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { createEffects } from './Effects';
import { UI } from './UI';
import { setupEventHandlers } from '../events';
import { sound } from '../sound';

const calculateDimensions = () => {
  const windowAspect = window.innerWidth / window.innerHeight;
  const targetAspect = 16 / 9;

  let width, height;

  if (windowAspect > targetAspect) {
    // Window is wider than 16:9, so fit to height
    height = window.innerHeight;
    width = height * targetAspect;
  } else {
    // Window is taller than 16:9, so fit to width
    width = window.innerWidth;
    height = width / targetAspect;
  }

  return { width, height };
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

// The CRT effects (3px scanlines and phosphor mask, per-pixel grain, the 1920x1080 text texture)
// are tuned for a render about this many pixels tall, as on a 14" MacBook Pro.
const TARGET_RENDER_HEIGHT = 900;

// Render near TARGET_RENDER_HEIGHT and let the browser upscale by a whole number. Uneven
// upscales (125%/150% display scaling) and native 4K renders change how the effects look.
// shortcut: assumes the browser upscales the canvas smoothly; set image-rendering if that changes.
const pixelRatioFor = (cssHeight: number) => {
  const dpr = window.devicePixelRatio || 1;
  const upscale = Math.max(1, Math.round((cssHeight * dpr) / TARGET_RENDER_HEIGHT));
  return dpr / upscale;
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
    renderer.setPixelRatio(pixelRatioFor(renderHeight));
    renderer.setSize(renderWidth, renderHeight);

    // Attach renderer canvas to the DOM
    mount.appendChild(renderer.domElement);

    // Video setup
    const video = document.createElement('video');
    video.src = '/BG.mp4';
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
    // Shader effects work in pixels of the drawing buffer
    const syncResolution = () => renderer.getDrawingBufferSize(material.uniforms.u_resolution.value);
    syncResolution();
    scene.add(effects);

    // Setup event handlers for user interactions
    const events = setupEventHandlers(renderer, ui, material, reducedMotion);

    updateCanvasPosition(renderer.domElement);

    // Window Resize Handler
    const handleResize = () => {
      const { width, height } = calculateDimensions();
      // Pixel ratio can change when the window moves to another monitor
      renderer.setPixelRatio(pixelRatioFor(height));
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
      u.u_power.value = reducedMotion ? 1 : Math.min(t / 0.5, 1);
      u.u_videoFade.value = ui.lockedAt === null ? 0 : reducedMotion ? 1 : Math.min((t - ui.lockedAt) / 0.6, 1);

      // Attempt to resume video playback if it gets paused
      if (videoReady && video.paused) playVideo();

      const hovers = events.update();
      const timedOut = t > VIDEO_TIMEOUT;
      ui.update(t, timedOut ? 1 : loadProgress(), videoReady || timedOut, hovers, reducedMotion);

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
