import * as THREE from 'three';
import { UI } from './components/UI';
import { buttons } from './config';
import { sound } from './sound';

export function setupEventHandlers(
  renderer: THREE.WebGLRenderer,
  ui: UI,
  material: THREE.ShaderMaterial,
  reducedMotion: boolean,
) {
  let hoveredIndex = -1;
  const hovers = new Array(buttons.length).fill(0);
  const targetHovers = new Array(buttons.length).fill(0);
  const targetMouse = new THREE.Vector2(0, 0);
  const lastMouse = targetMouse.clone();
  // Tilt, parallax and the cursor spectrum need a hovering pointer; on touch screens they would
  // jump to each tap and stay there.
  const mouseEffects = !reducedMotion && window.matchMedia('(hover: hover)').matches;
  let targetPresence = 0;
  const canvas = renderer.domElement;

  // Map a screen point to UI layout units (ui.W x ui.H) with the same tilt, barrel distortion
  // and text-layer shift as the fragment shader in Effects.tsx, so hit areas match what is drawn.
  // The cursor magnet is skipped: it displaces nothing at the cursor itself.
  const screenToTexture = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    const u = material.uniforms;
    const aspect: number = u.u_aspect.value;
    const k: number = u.u_distortionAmount.value;
    const tilt: number = u.u_tiltAmount.value;
    const shift: number = u.u_textShift.value;
    const mouse: THREE.Vector2 = u.u_mouse.value;

    let x = (((clientX - rect.left) / rect.width) * 2 - 1) * aspect;
    let y = (1 - (clientY - rect.top) / rect.height) * 2 - 1;
    const den = 1 + (x * mouse.x + y * mouse.y) * tilt;
    x /= den;
    y /= den;
    const scale = 1 + k * (x * x + y * y); // (r + k r^3) / r
    const tu = ((x * scale) / aspect) * 0.5 + 0.5 - mouse.x * shift;
    const tv = y * scale * 0.5 + 0.5 - mouse.y * shift;

    // Texture is flipped on upload: v = 1 is the canvas top
    return { x: tu * ui.W, y: (1 - tv) * ui.H };
  };

  const buttonAt = (clientX: number, clientY: number) => {
    const { x, y } = screenToTexture(clientX, clientY);
    return ui.buttonRects.findIndex(r => r !== null && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
  };

  const glitch = (amount: number) => {
    if (!reducedMotion) {
      material.uniforms.u_glitch.value = Math.max(material.uniforms.u_glitch.value, amount);
    }
  };

  const handleClick = (event: MouseEvent) => {
    const index = buttonAt(event.clientX, event.clientY);
    if (index < 0) return;
    event.preventDefault();
    glitch(1);
    sound.blip(440, 0.12, 0.06);
    window.open(buttons[index].url, '_blank', 'noopener,noreferrer');
  };

  const handleMouseMove = (event: MouseEvent) => {
    targetMouse.set((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
    const rect = canvas.getBoundingClientRect();
    material.uniforms.u_cursor.value.set((event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height);
    targetPresence = mouseEffects ? 1 : 0;

    const index = buttonAt(event.clientX, event.clientY);
    if (index === hoveredIndex) return;
    hoveredIndex = index;
    targetHovers.forEach((_, i) => (targetHovers[i] = i === index ? 1 : 0));
    canvas.style.cursor = index >= 0 ? 'pointer' : 'default';
    if (index >= 0) {
      glitch(0.5);
      sound.blip();
    }
  };

  const handleLeave = () => {
    targetPresence = 0;
    targetMouse.set(0, 0);
  };

  canvas.addEventListener('click', handleClick);
  window.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseleave', handleLeave);
  window.addEventListener('blur', handleLeave);

  // Call once per frame. Returns current hover progress per button.
  const update = () => {
    for (let i = 0; i < buttons.length; i++) {
      hovers[i] += (targetHovers[i] - hovers[i]) * 0.1;
      if (Math.abs(hovers[i] - targetHovers[i]) < 0.01) hovers[i] = targetHovers[i];
    }
    const u = material.uniforms;
    if (mouseEffects) u.u_mouse.value.lerp(targetMouse, 0.05);
    u.u_glitch.value *= 0.9;
    u.u_presence.value += (targetPresence - u.u_presence.value) * 0.08;

    // Speed: fast flicks push toward 1, then it eases back down
    const speed = !mouseEffects ? 0 : Math.min(targetMouse.distanceTo(lastMouse) * 12, 1);
    u.u_speed.value += (speed - u.u_speed.value) * (speed > u.u_speed.value ? 0.3 : 0.05);
    lastMouse.copy(targetMouse);
    return hovers;
  };

  return {
    cleanup: () => {
      canvas.removeEventListener('click', handleClick);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    },
    update,
  };
}
