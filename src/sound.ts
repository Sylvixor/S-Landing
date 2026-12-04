// Synthesized CRT hum and UI blips via WebAudio: no audio assets needed.
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = false;

const startHum = (ac: AudioContext, out: AudioNode) => {
  const osc = ac.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.value = 60;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 180;
  const gain = ac.createGain();
  gain.gain.value = 0.02;
  osc.connect(filter).connect(gain).connect(out);
  osc.start();
};

export const sound = {
  get enabled() {
    return enabled;
  },

  // Must run inside a user gesture so the browser allows audio.
  toggle(): boolean {
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      startHum(ctx, master);
    }
    enabled = !enabled;
    if (enabled) ctx.resume();
    master!.gain.setTargetAtTime(enabled ? 1 : 0, ctx.currentTime, 0.05);
    return enabled;
  },

  blip(freq = 880, duration = 0.05, volume = 0.04) {
    if (!enabled || !ctx || !master) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq / 2, t + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + duration);
  },
};
