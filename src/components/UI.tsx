import * as THREE from 'three';
import { buttons, headline } from '../config';

export type ButtonRect = { x: number; y: number; w: number; h: number };

// Layout space: the short side is 1080 units on the full 16:9 screen and 600 in compact mode
// (narrow screens, bigger text); the long side follows the screen's aspect. The canvas itself
// matches the render resolution.

const CPS = 35; // main typewriter speed, characters per second
// Boot: terminal lines, each typed, then dot leaders run out to an aligned status column.
const BOOT_START = 0.6; // seconds; after the power-on line opens
const BOOT_CPS = 38;
const BOOT_X = 60;
const BOOT_Y = 30;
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
const HEAD_FONT = "bold 45px 'Courier New', Courier, monospace";
const MARGIN_X = 60;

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
  // Layout size in units (see setResolution); events.ts maps hit-tests into this space.
  public W = 1920;
  public H = 1080;
  // Compact mode (narrow screens): centered layout, no video behind it. Set by Scene.tsx.
  public compact = false;

  constructor() {
    // Create the canvas element for drawing UI elements
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;

    this.canvas.width = this.W;
    this.canvas.height = this.H;

    // Create Three.js texture from canvas
    this.texture = new THREE.CanvasTexture(this.canvas);

    // Use nearest filtering for sharp text edges
    this.texture.minFilter = THREE.NearestFilter;
    this.texture.magFilter = THREE.NearestFilter;
    this.texture.generateMipmaps = false;
  }

  // Match the canvas to the render resolution so text is drawn 1:1, crisp at any screen size.
  public setResolution(width: number, height: number, compact: boolean) {
    if (this.canvas.width === width && this.canvas.height === height && this.compact === compact) return;
    this.compact = compact;
    this.canvas.width = width;
    this.canvas.height = height;
    const aspect = width / height;
    const short = compact ? 600 : 1080;
    this.W = aspect >= 1 ? short * aspect : short;
    this.H = aspect >= 1 ? short : short / aspect;
    this.ctx.setTransform(width / this.W, 0, 0, height / this.H, 0, 0);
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
      this.ctx.clearRect(0, 0, this.W, this.H);
      this.drawBoot(t, progress, signalOk);
      this.texture.needsUpdate = true;
      return true;
    }

    const totalChars = [...this.headLines(), ...buttons.map(b => b.text)].join('').length;
    const mainChars = instant ? totalChars : clamp(Math.floor((t - mainStart) * CPS), 0, totalChars);
    const cursorOn = mainChars < totalChars || Math.floor(t * 2.5) % 2 === 0;
    // Credit fades in once the headline and buttons have finished typing
    const creditAlpha = instant ? 1 : clamp((t - mainStart - totalChars / CPS) / CREDIT_FADE, 0, 1);
    const key = `${mainChars}|${cursorOn}|${creditAlpha.toFixed(2)}|${hovers.map(h => h.toFixed(2))}`;
    if (key === this.lastKey) return false;
    this.lastKey = key;

    this.ctx.clearRect(0, 0, this.W, this.H);
    this.drawMain(mainChars, cursorOn, hovers, creditAlpha);
    this.texture.needsUpdate = true;
    return true;
  }

  // One headline line when it fits the screen width, else the configured lines (compact mode
  // always stacks them, centered)
  private headLines(): string[] {
    if (this.compact) return headline;
    this.ctx.font = HEAD_FONT;
    return this.ctx.measureText(HEADLINE).width <= this.W - 2 * MARGIN_X ? [HEADLINE] : headline;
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
    // Shrink the boot font on narrow screens so a full line with its [ OK ] tag fits
    const size = Math.min(40, Math.floor((this.W - 2 * BOOT_X) / ((STATUS_COL + 6) * 0.6)));
    const lineH = Math.round(size * 1.45);
    this.setOutlinedText(`bold ${size}px 'Courier New', Courier, monospace`);
    const cell = this.ctx.measureText('M').width;
    const blink = Math.floor(t * 2.5) % 2 === 0;
    let cursor: { x: number; y: number; solid: boolean } | null = null;

    let start = BOOT_START;
    for (let i = 0; i < BOOT_STEPS.length && t >= start; i++) {
      const step = BOOT_STEPS[i];
      const times = BOOT_TYPE_TIMES[i];
      const y = BOOT_Y + i * lineH;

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
    const lineH = 58;
    const paddingY = 6;
    const paddingX = 16;
    const btnHeight = 50;
    const btnGap = 20;
    const headToButtons = 90;
    const btnFont = "bold 40px 'Courier New', Courier, monospace";

    // Full screen: top-left. Compact: the whole block centered on the screen.
    this.setOutlinedText(HEAD_FONT);
    const lines = this.headLines();
    const blockH = (lines.length - 1) * lineH + headToButtons + buttons.length * (btnHeight + btnGap) - btnGap;
    const headY = this.compact ? Math.round((this.H - blockH) / 2) : 30;
    const lineX = (line: string) => (this.compact ? (this.W - this.ctx.measureText(line).width) / 2 : MARGIN_X);

    // Headline, typed line by line (each line keeps its final position while typing)
    let widest = 0;
    let typedWidest = 0;
    let headCursor = { x: lineX(lines[0]), y: headY, font: HEAD_FONT };
    const headChars = lines.join('').length;
    const typedHeadChars = clamp(remaining, 0, headChars);
    lines.forEach((line, i) => {
      const y = headY + i * lineH;
      const x = lineX(line);
      const typed = line.slice(0, Math.max(0, remaining));
      if (typed) this.drawOutlined(typed, x, y);
      const typedWidth = this.ctx.measureText(typed).width;
      widest = Math.max(widest, this.ctx.measureText(line).width);
      typedWidest = Math.max(typedWidest, typedWidth);
      if (remaining >= 0 && remaining < line.length) cursor = { x: x + typedWidth, y, font: HEAD_FONT };
      if (typed) headCursor = { x: x + typedWidth, y, font: HEAD_FONT };
      remaining -= line.length;
    });
    const lastLineY = headY + (lines.length - 1) * lineH;
    const buttonY = lastLineY + headToButtons;

    // Divider, centred in the gap between the lowest descender and the button tops. Full screen:
    // grows with the typed headline and covers the cursor cell after it. Compact: grows from the
    // centre to the widest line.
    const cell = this.ctx.measureText('M').width;
    const textBottom = lastLineY + this.ctx.measureText(lines[lines.length - 1]).actualBoundingBoxDescent;
    const dividerY = Math.round((textBottom + buttonY - paddingY / 2) / 2);
    const dividerW = this.compact ? widest * (typedHeadChars / headChars) : typedWidest + cell;
    const dividerX = this.compact ? (this.W - dividerW) / 2 : MARGIN_X;
    this.ctx.save();
    this.ctx.shadowColor = 'transparent';
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    this.ctx.fillRect(dividerX, dividerY - 1, dividerW, 2);
    this.ctx.restore();

    this.ctx.font = btnFont;

    for (let i = 0; i < buttons.length && remaining > 0; i++) {
      const buttonText = buttons[i].text.slice(0, remaining);
      const typingThis = remaining < buttons[i].text.length;
      remaining -= buttons[i].text.length;
      const hoverProgress = hovers[i];
      const buttonX = this.compact ? (this.W - this.ctx.measureText(buttons[i].text).width) / 2 : MARGIN_X + 15;

      // Calculate button dimensions with padding
      const btnWidth = this.ctx.measureText(buttonText).width + paddingX * 2;
      const currentButtonY = buttonY + i * (btnHeight + btnGap);
      // Center the label on its actual glyphs (fonts differ per platform), using the full label so
      // it doesn't move while typing. With textBaseline 'top', 'M' ends at the baseline.
      this.ctx.textBaseline = 'alphabetic';
      const ink = this.ctx.measureText(buttons[i].text);
      this.ctx.textBaseline = 'top';
      const baselineFromTop = this.ctx.measureText('M').actualBoundingBoxDescent;
      const inkHeight = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent;
      const btnX = buttonX - paddingX;
      const btnY = currentButtonY - paddingY / 2;
      const labelY = btnY + (btnHeight - inkHeight) / 2 + ink.actualBoundingBoxAscent - baselineFromTop;
      this.buttonRects[i] = { x: btnX, y: btnY, w: btnWidth, h: btnHeight };

      this.ctx.save();

      // Dynamic fill alpha based on hover progress
      this.ctx.fillStyle = `rgba(100, 100, 120, ${0.2 + 0.8 * hoverProgress})`;
      this.ctx.beginPath();
      this.ctx.roundRect(btnX, btnY, btnWidth, btnHeight, 6);
      this.ctx.fill();

      // Draw button border
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      this.ctx.lineWidth = 1.5; // about the weight the border had before the canvas matched the render size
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
      if (hoverProgress < 0.1) this.ctx.strokeText(buttonText, buttonX, labelY);
      this.ctx.fillText(buttonText, buttonX, labelY);
      this.ctx.restore();

      if (typingThis) cursor = { x: buttonX + this.ctx.measureText(buttonText).width, y: labelY, font: btnFont };
    }

    // Typing done: cursor blinks after the headline
    if (!cursor) cursor = headCursor;
    if (cursorOn) {
      this.setOutlinedText(cursor.font);
      this.drawCursor(cursor.x, cursor.y);
    }

    // Credit text in the bottom-right corner (compact: bottom centre), fading in
    this.textLevel = creditAlpha * creditAlpha * (3 - 2 * creditAlpha); // smoothstep ease
    this.setOutlinedText("bold 45px 'Courier New', Courier, monospace");
    const creditText = 'syl.os v1.0';
    const creditWidth = this.ctx.measureText(creditText).width;
    const creditX = this.compact ? (this.W - creditWidth) / 2 : this.W - creditWidth - MARGIN_X;
    this.drawOutlined(creditText, creditX, this.H - 85, 0);
    this.textLevel = 1;
  }
}

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
