import * as THREE from 'three';
import { UI } from './UI';

// CRT post-process: scanlines, mask, vignette, grain, tracking bar and the power-on line.
// uv: 0..1 screen-space texture coords, res: render size in px, power: 0..1 power-on progress.
export const crtPostGLSL = `
  float crtHash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  vec3 crtPost(vec3 col, vec2 uv, vec2 res, float time, float power) {
    // Rolling VHS tracking bar drifting down the screen
    float barY = 1.0 - fract(time * 0.08);
    float bar = exp(-pow((uv.y - barY) * 30.0, 2.0));
    col += bar * 0.05;
    col *= 1.0 - bar * 0.15 * step(0.5, crtHash(vec2(floor(uv.y * 200.0), floor(time * 30.0))));

    // Scanlines follow the curved screen (3px period avoids pixel-grid moire)
    col *= 0.88 + 0.12 * sin(uv.y * res.y * 2.0944);

    // RGB phosphor mask, aligned to render pixels
    float m = mod(gl_FragCoord.x, 3.0);
    vec3 mask = m < 1.0 ? vec3(1.0, 0.8, 0.8) : m < 2.0 ? vec3(0.8, 1.0, 0.8) : vec3(0.8, 0.8, 1.0);
    col *= mix(vec3(1.0), mask, 0.3) * 1.15; // boost offsets mask + scanline darkening

    // Vignette
    float v = 16.0 * uv.x * uv.y * (1.0 - uv.x) * (1.0 - uv.y);
    col *= mix(0.55, 1.0, pow(clamp(v, 0.0, 1.0), 0.3));

    // Film grain
    col += (crtHash(uv * res + fract(time) * 100.0) - 0.5) * 0.05;

    // Power-on: a bright line opens horizontally, then vertically
    vec2 c = abs(uv - 0.5) * 2.0;
    float sx = smoothstep(0.0, 0.35, power);
    float sy = max(smoothstep(0.35, 1.0, power), 0.006);
    float inside = step(c.x, sx) * step(c.y, sy);
    float opening = 1.0 - smoothstep(0.35, 1.0, power);
    // Light only where the beam is (the thin line, then the two edges sweeping open); the opened
    // area gets a faint phosphor wash, never a full-screen white flash in a dark room.
    float edge = exp(-pow((sy - c.y) * 80.0, 2.0));
    col = col * inside + inside * opening * vec3(0.75, 0.85, 1.0) * (0.1 + 0.9 * edge);
    // Soft phosphor halo around the opening line
    float halo = exp(-pow(max(c.y - sy, 0.0) * 18.0, 2.0)) * smoothstep(sx + 0.05, sx - 0.05, c.x);
    col += (1.0 - inside) * halo * opening * vec3(0.2, 0.25, 0.35) * step(0.001, power);

    return col;
  }
`;

export function createEffects(videoTexture: THREE.VideoTexture, ui: UI): THREE.Mesh {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      // Main textures
      u_texture: { value: videoTexture },
      u_combinedTexture: { value: ui.texture },

      // Display properties
      u_aspect: { value: 16 / 9 }, // screen width / height, set by Scene.tsx
      u_videoAspect: { value: 16 / 9 }, // set once the video's size is known
      u_resolution: { value: new THREE.Vector2(1920, 1080) }, // drawing buffer size, set by Scene.tsx

      // Visual effect controls
      u_distortionAmount: { value: 0.06 },
      u_bloom: { value: 0.8 },
      u_time: { value: 0 },

      // Mouse, driven by events.ts. events.ts reads u_tiltAmount/u_textShift for hit-testing.
      u_mouse: { value: new THREE.Vector2(0, 0) }, // -1..1 across the window, smoothed
      u_cursor: { value: new THREE.Vector2(0.5, 0.5) }, // cursor in screen uv (0..1, y up)
      u_presence: { value: 0 }, // 0..1, cursor over the page
      u_speed: { value: 0 }, // 0..1, smoothed cursor speed
      u_tiltAmount: { value: 0.05 },
      u_textShift: { value: 0.004 },
      u_glitch: { value: 0 }, // 0..1, spikes on hover/click

      // Boot sequence, driven by Scene.tsx
      u_power: { value: 0 }, // 0..1, power-on line
      u_videoFade: { value: 0 }, // 0..1, fades the video in after boot
    },

    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,

    fragmentShader: `
      precision highp float;
      varying vec2 vUv;

      // Uniform inputs from JavaScript
      uniform sampler2D u_texture;
      uniform sampler2D u_combinedTexture;
      uniform float u_aspect;
      uniform float u_videoAspect;
      uniform float u_distortionAmount;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform float u_bloom;
      uniform vec2 u_mouse;
      uniform vec2 u_cursor;
      uniform float u_presence;
      uniform float u_speed;
      uniform float u_tiltAmount;
      uniform float u_textShift;
      uniform float u_glitch;
      uniform float u_power;
      uniform float u_videoFade;

      ${crtPostGLSL}

      // Calculate distance to a rounded rectangle
      float roundedRectDistance(vec2 pt, vec2 size, float radius) {
        vec2 halfSize = size * 0.5;
        vec2 d = abs(pt) - halfSize + vec2(radius);
        return length(max(d, 0.0)) - radius;
      }

      // Generate pseudo-random noise for glitch effects
      float noise2d(vec2 uv) {
        return fract(sin(dot(uv.xy, vec2(12.9898,78.233))) * 43758.5453);
      }

      //Apply chromatic aberration effect
      vec3 chromaticAberration(sampler2D tex, vec2 uv, float amount) {
        vec2 center = vec2(0.5);
        vec2 dir = uv - center;
        float dist = length(dir);
        vec2 offset = normalize(dir) * amount * dist;

        // Sample each color channel with slight offset
        float r = texture2D(tex, uv + offset).r;
        float g = texture2D(tex, uv).g;
        float b = texture2D(tex, uv - offset).b;
        return vec3(r, g, b);
      }

      void main() {
        // CRT "magnet": pinch the picture around the cursor (zero displacement at the cursor itself)
        vec2 toCursor = (vUv - u_cursor) * vec2(u_aspect, 1.0);
        float magnet = u_presence * (0.35 + u_speed) * exp(-dot(toCursor, toCursor) * 30.0);
        vec2 screenUV = vUv - (vUv - u_cursor) * magnet * 0.12;

        // Convert UV coordinates to centered coordinate system
        vec2 uv = screenUV * 2.0 - 1.0;
        uv.x *= u_aspect;

        // 3D tilt: the side nearest the mouse leans toward the viewer
        // (events.ts mirrors tilt + barrel + text shift for hit-testing; keep them in sync)
        uv /= 1.0 + dot(uv, u_mouse * u_tiltAmount);

        // Apply barrel distortion for CRT effect
        float r = length(uv);
        float distortedR = r + u_distortionAmount * pow(r, 3.0);
        vec2 distortedUV = uv * (distortedR / r);

        // Create rounded rectangle mask for screen edges
        float dist = roundedRectDistance(distortedUV, vec2(u_aspect * 2.0, 2.0), 0.12);
        if (dist > 0.0) discard;

        // Convert back to texture coordinates
        vec2 finalUV = distortedUV;
        finalUV.x /= u_aspect;
        finalUV = finalUV * 0.5 + 0.5;

        // Discard pixels outside valid texture range
        if (finalUV.x < 0.0 || finalUV.x > 1.0 || finalUV.y < 0.0 || finalUV.y > 1.0) discard;

        // Glitch tear: random horizontal bands slip sideways while u_glitch is high
        float band = step(1.0 - u_glitch * 0.25, noise2d(vec2(floor(finalUV.y * 40.0), floor(u_time * 20.0))));
        float tear = band * (noise2d(vec2(floor(finalUV.y * 40.0), u_time)) - 0.5) * 0.04 * u_glitch;

        // Video background: deepest layer, moves against the mouse; cropped to cover the screen
        vec2 cover = vec2(min(1.0, u_aspect / u_videoAspect), min(1.0, u_videoAspect / u_aspect));
        vec2 videoUV = (finalUV - 0.5) * cover * 0.97 + 0.5 + u_mouse * 0.012 + vec2(tear, 0.0);

        // Apply chromatic aberration to the video texture (more when moving fast)
        float caAmount = 0.007 + u_glitch * 0.02 + u_speed * 0.012;
        vec3 videoColor = chromaticAberration(u_texture, videoUV, caAmount);

        // Generate bloom effect by sampling surrounding pixels
        vec3 bloom = vec3(0.0);
        float bloomRadius = 0.005;
        for(int i = 0; i < 8; i++) {
          float angle = float(i) * 0.785398; // 45 degree increments
          vec2 offset = vec2(cos(angle), sin(angle)) * bloomRadius;
          bloom += chromaticAberration(u_texture, videoUV + offset, caAmount) * 0.125;
        }

        // Mix original video with bloom effect
        videoColor = mix(videoColor, bloom, u_bloom * 0.3);

        // Dim the video to make UI overlay more visible; fade in after boot
        videoColor *= 0.5 * u_videoFade;

        // UI layer floats above the video: moves with the mouse
        vec2 textUV = finalUV - u_mouse * u_textShift;

        // Generate glitch offsets using noise (stronger while glitching or moving fast)
        float glitchScale = 1.0 + u_glitch * 6.0 + u_speed * 1.5;
        float glitchXOffset = (noise2d(vec2(textUV.y * 100.0, u_time * 35.0)) - 0.5) * 0.002 * glitchScale;
        float glitchYOffset = (noise2d(vec2(textUV.x * 100.0 + 1000.0, u_time * 25.0)) - 0.5) * 0.002 * glitchScale;
        vec2 glitchOffset = vec2(glitchXOffset + tear, glitchYOffset);
        vec2 glitchUV = (textUV + glitchOffset);

        // Sample the UI texture with glitch offset
        vec4 textSample = texture2D(u_combinedTexture, glitchUV);

        // Calculate luminance for alpha blending
        float lum = dot(textSample.rgb, vec3(0.299, 0.587, 0.114));
        float alpha = smoothstep(0.15, 0.65, lum);

        // Create glow effect around UI elements
        float glow = 0.0;
        float glowRadius = 0.02;
        glow += dot(texture2D(u_combinedTexture, glitchUV + vec2(glowRadius, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
        glow += dot(texture2D(u_combinedTexture, glitchUV - vec2(glowRadius, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
        glow += dot(texture2D(u_combinedTexture, glitchUV + vec2(0.0, glowRadius)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
        glow += dot(texture2D(u_combinedTexture, glitchUV - vec2(0.0, glowRadius)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;

        // Color the text with glow effect
        vec3 textColor = mix(vec3(1.0), vec3(0.6, 0.8, 1.0), glow);

        // Blend video background with UI overlay
        vec3 finalColor = mix(videoColor, textColor, alpha);

        // Magnet color spectrum, swirling around the cursor
        float angle = atan(toCursor.y, toCursor.x) / 6.2831;
        vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (angle + u_time * 0.3 + vec3(0.0, 0.33, 0.67)));
        finalColor = mix(finalColor, finalColor * rainbow * 1.6 + rainbow * 0.03, clamp(magnet * 2.5, 0.0, 1.0) * 0.55);

        // Apply flickering effect for retro feel
        float flicker = 0.95 + 0.1 * sin(u_time * 20.0 + textUV.y * 50.0);
        finalColor *= flicker;

        finalColor = crtPost(finalColor, finalUV, u_resolution, u_time, u_power);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `,
    transparent: true,
  });

  // Create a full-screen quad geometry
  const geometry = new THREE.PlaneGeometry(2, 2);

  // Create and return the mesh with shader material
  const mesh = new THREE.Mesh(geometry, material);
  return mesh;
}
