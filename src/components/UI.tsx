import * as THREE from 'three';
import { buttons, headline } from '../config';

export type ButtonRect = { x: number; y: number; w: number; h: number };

// Layout is in a fixed 1920x1080 space; the canvas itself matches the render resolution.
const W = 1920;
const H = 1080;

const CPS = 35; // main typewriter speed, characters per second
// Boot: terminal lines, each typed, then dot leaders run out to an aligned status column.
const BOOT_START = 0.6; // seconds; after the power-on line opens
const BOOT_CPS = 38;
const BOOT_X = 60;
const BOOT_Y = 30;
const BOOT_LINE_H = 58;
const BOOT_STEPS = [
  { label: 'syl.os booting', waitForSignal: false },
  { label: 'tuning signal', waitForSignal: true },
  { label: 'starting session', waitForSignal: false },
];
const STATUS_COL = 26; // character column of the [ OK ] tags
const LEADERS_TIME = 0.15;
const SPIN_MIN = 0.2; // spinner shows at least this long while waiting for the signal
const CREDIT_FADE = 0.9; // seconds for the bottom-right credit to fade in
const FADE = 0.35; // boot lines slide up and fade before the main screen types in

// Natural typing rhythm: per-character delays vary deterministically around 1 / BOOT_CPS
const charDelay = (i: number) => (0.55 + 0.9 * (Math.sin(i * 12.9898) * 43758.5453 - Math.floor(Math.sin(i * 12.9898) * 43758.5453))) / BOOT_CPS;
const typeTimes = (text: string) => {
  const times: number[] = [];
  let acc = 0;
  for (let i = 0; i < text.length; i++) times.push((acc += charDelay(i)));
  return times; // times[i]: seconds after line start when char i appears
};
const BOOT_TYPE_TIMES = BOOT_STEPS.map(step => typeTimes(step.label));
const HEADLINE = headline.join(' ');
const MAIN_TEXTS = [HEADLINE, ...buttons.map(b => b.text)];
const MAIN_CHARS = MAIN_TEXTS.join('').length;

export class UI {
  public texture: THREE.CanvasTexture;
  // Texture-space rects of buttons drawn so far, indexed like `buttons`; events.ts hit-tests these.
  public buttonRects: (ButtonRect | null)[] = buttons.map(() => null);
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  // Boot timeline marks, in seconds since mount. Scene.tsx reads lockedAt (video fades in) and phase.
  public lockedAt: number | null = null;
  private bootDoneAt: number | null = null;
  public phase: 'boot' | 'main' = 'boot';
  private lastKey = '';
  // The shader keys text visibility off brightness, not canvas alpha, so fades dim the text color.
  private textLevel = 1;

  constructor() {
    // Create the canvas element for drawing UI elements
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;

    this.canvas.width = W;
    this.canvas.height = H;

    // Create Three.js texture from canvas
    this.texture = new THREE.CanvasTexture(this.canvas);

    // Use nearest filtering for sharp text edges
    this.texture.minFilter = THREE.NearestFilter;
    this.texture.magFilter = THREE.NearestFilter;
    this.texture.generateMipmaps = false;
  }

  // Match the canvas to the render resolution so text is drawn 1:1, crisp at any screen size.
  public setResolution(width: number, height: number) {
    if (this.canvas.width === width && this.canvas.height === height) return;
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx.setTransform(width / W, 0, 0, height / H, 0, 0);
    this.texture.dispose(); // GPU storage is sized once per upload; reallocate at the new size
    this.lastKey = ''; // force a redraw
  }

  // Advance the boot/typewriter timeline. Redraws only when something visible changed.
  // progress: video load progress 0..1. signalOk: video playable (or gave up waiting).
  // instant: skip the animation (reduced motion).
  public update(t: number, progress: number, signalOk: boolean, hovers: number[], instant: boolean): boolean {
    if (instant && this.bootDoneAt === null) this.lockedAt = this.bootDoneAt = -Infinity;
    const mainStart = this.bootDoneAt === null ? Infinity : this.bootDoneAt + FADE;
    this.phase = t >= mainStart ? 'main' : 'boot';

    if (this.phase === 'boot') {
      // Boot animates every frame (typing, leaders, spinner); it only lasts a couple of seconds
      this.ctx.clearRect(0, 0, W, H);
      this.drawBoot(t, progress, signalOk);
      this.texture.needsUpdate = true;
      return true;
    }

    const mainChars = instant ? MAIN_CHARS : clamp(Math.floor((t - mainStart) * CPS), 0, MAIN_CHARS);
    const cursorOn = mainChars < MAIN_CHARS || Math.floor(t * 2.5) % 2 === 0;
    // Credit fades in once the headline and buttons have finished typing
    const creditAlpha = instant ? 1 : clamp((t - mainStart - MAIN_CHARS / CPS) / CREDIT_FADE, 0, 1);
    const key = `${mainChars}|${cursorOn}|${creditAlpha.toFixed(2)}|${hovers.map(h => h.toFixed(2))}`;
    if (key === this.lastKey) return false;
    this.lastKey = key;

    this.ctx.clearRect(0, 0, W, H);
    this.drawMain(mainChars, cursorOn, hovers, creditAlpha);
    this.texture.needsUpdate = true;
    return true;
  }

  private setOutlinedText(font: string) {
    this.ctx.font = font;
    this.ctx.textBaseline = 'top';
    const v = Math.round(255 * this.textLevel);
    this.ctx.fillStyle = `rgb(${v}, ${v}, ${v})`;
    this.ctx.shadowColor = 'rgba(0,0,0,0.85)';
    this.ctx.shadowBlur = 6;
    this.ctx.lineWidth = 3;
    this.ctx.strokeStyle = 'black';
  }

  // Terminal cursor in the current font: one character cell wide, resting on the text baseline,
  // with stroke weight matching the glyphs. x/y as for fillText with textBaseline 'top'.
  private drawCursor(x: number, y: number) {
    const m = this.ctx.measureText('M');
    const size = parseFloat(this.ctx.font.match(/(\d+)px/)![1]);
    const thickness = Math.max(3, Math.round(size * 0.1));
    this.ctx.fillRect(x + m.width * 0.1, y + m.actualBoundingBoxDescent - thickness, m.width * 0.8, thickness);
  }

  // strokeOffset > 0 drops the black outline below the fill, like a shadow
  private drawOutlined(text: string, x: number, y: number, strokeOffset = 10) {
    this.ctx.strokeText(text, x, y + strokeOffset);
    this.ctx.fillText(text, x, y);
  }

  private drawBoot(t: number, _progress: number, signalOk: boolean) {
    this.ctx.save();
    if (this.bootDoneAt !== null) {
      // Exit: lines slide up and fade out
      const p = clamp((t - this.bootDoneAt) / FADE, 0, 1);
      this.textLevel = 1 - p;
      this.ctx.translate(0, -40 * p * p);
    }
    this.setOutlinedText("bold 40px 'Courier New', Courier, monospace");
    const cell = this.ctx.measureText('M').width;
    const blink = Math.floor(t * 2.5) % 2 === 0;
    let cursor: { x: number; y: number; solid: boolean } | null = null;

    let start = BOOT_START;
    for (let i = 0; i < BOOT_STEPS.length && t >= start; i++) {
      const step = BOOT_STEPS[i];
      const times = BOOT_TYPE_TIMES[i];
      const y = BOOT_Y + i * BOOT_LINE_H;

      // Prompt + typed label
      const typedCount = times.filter(ct => ct <= t - start).length;
      const text = '> ' + step.label.slice(0, typedCount);
      this.drawOutlined(text, BOOT_X, y);
      cursor = { x: BOOT_X + this.ctx.measureText(text).width, y, solid: true };
      const typedAt = start + times[times.length - 1];
      if (t < typedAt) break;

      // Dot leaders run out to the status column
      const labelEnd = 2 + step.label.length + 1;
      const maxDots = STATUS_COL - labelEnd - 1;
      const dots = Math.floor(clamp((t - typedAt) / LEADERS_TIME, 0, 1) * maxDots);
      this.drawOutlined('.'.repeat(dots), BOOT_X + labelEnd * cell, y);
      cursor = { x: BOOT_X + (labelEnd + dots) * cell, y, solid: true };
      const leadersAt = typedAt + LEADERS_TIME;
      if (t < leadersAt) break;

      // Status: spinner while waiting for the video, then [ OK ]
      const statusX = BOOT_X + STATUS_COL * cell;
      let okAt = leadersAt + 0.08;
      if (step.waitForSignal) {
        if (this.lockedAt === null && signalOk && t >= leadersAt + SPIN_MIN) this.lockedAt = t;
        okAt = this.lockedAt ?? Infinity;
      }
      if (t < okAt) {
        this.drawOutlined(`[ ${'|/-\\'[Math.floor(t * 12) % 4]}  ]`, statusX, y);
        cursor = null;
        break;
      }
      this.drawOutlined('[ OK ]', statusX, y);
      cursor = { x: statusX + 6 * cell, y, solid: false };

      if (i === BOOT_STEPS.length - 1 && this.bootDoneAt === null && t >= okAt + 0.35) this.bootDoneAt = t;
      start = okAt + 0.12;
    }

    if (cursor && (cursor.solid || blink)) this.drawCursor(cursor.x, cursor.y);
    this.ctx.restore();
    this.textLevel = 1;
  }

  private drawMain(chars: number, cursorOn: boolean, hovers: number[], creditAlpha: number) {
    this.buttonRects = buttons.map(() => null);
    let remaining = chars;
    let cursor: { x: number; y: number; font: string } | null = null;
    const headY = 30;
    const buttonY = 120;
    const paddingY = 6;

    // Headline
    const headFont = "bold 45px 'Courier New', Courier, monospace";
    this.setOutlinedText(headFont);
    const welcomeX = 60;
    const typedHead = HEADLINE.slice(0, remaining);
    remaining -= HEADLINE.length;
    this.drawOutlined(typedHead, welcomeX, headY);
    const typedWidth = this.ctx.measureText(typedHead).width;
    const headCursor = { x: welcomeX + typedWidth, y: headY, font: headFont };
    if (remaining < 0) cursor = headCursor;

    // Divider: grows with the typed headline and covers the cursor cell after it,
    // centred in the gap between the lowest descender and the button tops.
    const cell = this.ctx.measureText('M').width;
    const textBottom = headY + this.ctx.measureText(HEADLINE).actualBoundingBoxDescent;
    const dividerY = Math.round((textBottom + buttonY - paddingY / 2) / 2);
    this.ctx.save();
    this.ctx.shadowColor = 'transparent';
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    this.ctx.fillRect(welcomeX, dividerY - 1, typedWidth + cell, 2);
    this.ctx.restore();

    const btnFont = "bold 40px 'Courier New', Courier, monospace";
    this.ctx.font = btnFont;
    const buttonX = 75;
    const btnHeight = 50;

    for (let i = 0; i < buttons.length && remaining > 0; i++) {
      const buttonText = buttons[i].text.slice(0, remaining);
      const typingThis = remaining < buttons[i].text.length;
      remaining -= buttons[i].text.length;
      const hoverProgress = hovers[i];

      // Calculate button dimensions with padding
      const paddingX = 16;
      const btnWidth = this.ctx.measureText(buttonText).width + paddingX * 2;
      const currentButtonY = buttonY + i * (btnHeight + 20);
      const btnX = buttonX - paddingX;
      const btnY = currentButtonY - paddingY / 2;
      this.buttonRects[i] = { x: btnX, y: btnY, w: btnWidth, h: btnHeight };

      this.ctx.save();

      // Dynamic fill alpha based on hover progress
      this.ctx.fillStyle = `rgba(100, 100, 120, ${0.2 + 0.8 * hoverProgress})`;
      this.ctx.beginPath();
      this.ctx.roundRect(btnX, btnY, btnWidth, btnHeight, 6);
      this.ctx.fill();

      // Draw button border
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      this.ctx.lineWidth = 1;
      this.ctx.stroke();

      // Not hovered: shadow and stroke for visibility. Hovered: clean, no shadow.
      if (hoverProgress < 0.1) {
        this.ctx.shadowColor = 'rgba(0,0,0,0.85)';
        this.ctx.shadowBlur = 6;
        this.ctx.lineWidth = 3;
        this.ctx.strokeStyle = 'black';
      } else {
        this.ctx.shadowColor = 'transparent';
        this.ctx.shadowBlur = 0;
        this.ctx.lineWidth = 0;
      }

      // Animate text color from white to black on hover
      const c = 255 - 255 * hoverProgress;
      this.ctx.fillStyle = `rgb(${c}, ${c}, ${c})`;
      if (hoverProgress < 0.1) this.ctx.strokeText(buttonText, buttonX, currentButtonY);
      this.ctx.fillText(buttonText, buttonX, currentButtonY);
      this.ctx.restore();

      if (typingThis) cursor = { x: buttonX + this.ctx.measureText(buttonText).width, y: currentButtonY, font: btnFont };
    }

    // Typing done: cursor blinks after the headline
    if (!cursor) cursor = headCursor;
    if (cursorOn) {
      this.setOutlinedText(cursor.font);
      this.drawCursor(cursor.x, cursor.y);
    }

    // Credit text in bottom-right corner, fading in
    this.textLevel = creditAlpha * creditAlpha * (3 - 2 * creditAlpha); // smoothstep ease
    this.setOutlinedText("bold 45px 'Courier New', Courier, monospace");
    const creditText = 'syl.os v1.0';
    const creditX = W - this.ctx.measureText(creditText).width - 60;
    this.drawOutlined(creditText, creditX, H - 85, 0);
    this.textLevel = 1;
  }
}

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
