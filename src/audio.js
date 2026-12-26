/**
 * Tiny procedural WebAudio soundscape: no assets, all synthesized.
 * The context is created lazily on the first user gesture.
 */
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.ambientStarted = false;
    this.ambientNodes = [];
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      this.startAmbient();
    } catch {
      this.ctx = null;
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.55, this.ctx.currentTime, 0.08);
    }
  }

  noiseBuffer(seconds = 2) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      // brown-ish noise
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      data[i] = last * 3.2;
    }
    return buffer;
  }

  startAmbient() {
    if (!this.ctx || this.ambientStarted) return;
    this.ambientStarted = true;
    const ctx = this.ctx;

    // deep underwater rumble
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer(4);
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;
    const ng = ctx.createGain();
    ng.gain.value = 0.55;
    noise.connect(lp).connect(ng).connect(this.master);
    noise.start();
    this.ambientNodes.push(noise);

    // slow harmonic drone
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.055;
    droneGain.connect(this.master);
    [55, 82.4, 110.2].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = i === 2 ? 0.22 : 0.5;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05 + i * 0.023;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.18;
      lfo.connect(lfoGain).connect(g.gain);
      osc.connect(g).connect(droneGain);
      osc.start();
      lfo.start();
      this.ambientNodes.push(osc, lfo);
    });
  }

  tone({ freq = 440, endFreq = null, type = 'sine', dur = 0.2, vol = 0.2, delay = 0, attack = 0.008 }) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  noise({ dur = 0.2, vol = 0.2, freq = 800, q = 0.8, type = 'lowpass', delay = 0, endFreq = null }) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer(Math.max(0.25, dur + 0.1));
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, t0);
    if (endFreq) filter.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur);
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(g).connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.05);
  }

  play(name) {
    if (!this.ctx) return;
    switch (name) {
      case 'bite':
        this.noise({ dur: 0.12, vol: 0.28, freq: 900, endFreq: 200, type: 'bandpass', q: 0.9 });
        this.tone({ freq: 190, endFreq: 80, type: 'square', dur: 0.1, vol: 0.1 });
        break;
      case 'miss':
        this.noise({ dur: 0.14, vol: 0.12, freq: 700, endFreq: 250, type: 'bandpass' });
        break;
      case 'hit':
        this.noise({ dur: 0.1, vol: 0.26, freq: 1400, endFreq: 400, type: 'bandpass', q: 1.2 });
        this.tone({ freq: 150, endFreq: 70, type: 'triangle', dur: 0.14, vol: 0.16 });
        break;
      case 'eat':
        [523, 659, 784].forEach((f, i) => this.tone({ freq: f, type: 'sine', dur: 0.16, vol: 0.16, delay: i * 0.055 }));
        this.noise({ dur: 0.14, vol: 0.12, freq: 600, endFreq: 1500, type: 'bandpass' });
        break;
      case 'dna':
        [392, 523, 659, 880, 1046].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.3, vol: 0.13, delay: i * 0.065 }));
        break;
      case 'unlock':
        [523, 659, 784, 1046].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.42, vol: 0.15, delay: i * 0.075 }));
        this.noise({ dur: 0.45, vol: 0.08, freq: 500, endFreq: 4000, type: 'bandpass' });
        break;
      case 'hurt':
        this.tone({ freq: 220, endFreq: 70, type: 'sawtooth', dur: 0.26, vol: 0.16 });
        this.noise({ dur: 0.18, vol: 0.24, freq: 500, endFreq: 120, type: 'lowpass' });
        break;
      case 'dash':
        this.noise({ dur: 0.32, vol: 0.22, freq: 250, endFreq: 2200, type: 'bandpass', q: 1.4 });
        this.tone({ freq: 180, endFreq: 380, type: 'sine', dur: 0.24, vol: 0.08 });
        break;
      case 'roar':
        this.tone({ freq: 68, endFreq: 42, type: 'sawtooth', dur: 1.0, vol: 0.22, attack: 0.08 });
        this.tone({ freq: 96, endFreq: 54, type: 'square', dur: 0.85, vol: 0.09, attack: 0.1 });
        this.noise({ dur: 1.1, vol: 0.3, freq: 180, endFreq: 70, type: 'lowpass' });
        break;
      case 'charge':
        this.noise({ dur: 0.7, vol: 0.16, freq: 120, endFreq: 900, type: 'bandpass', q: 1.1 });
        break;
      case 'die':
        [330, 262, 196, 131].forEach((f, i) => this.tone({ freq: f, endFreq: f * 0.7, type: 'triangle', dur: 0.4, vol: 0.15, delay: i * 0.12 }));
        break;
      case 'zone':
        this.tone({ freq: 196, endFreq: 262, type: 'sine', dur: 0.6, vol: 0.08 });
        this.tone({ freq: 392, type: 'sine', dur: 0.8, vol: 0.05, delay: 0.1 });
        break;
      case 'victory':
        [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.7, vol: 0.15, delay: i * 0.12 }));
        this.tone({ freq: 131, type: 'sine', dur: 2.2, vol: 0.16, delay: 0.3 });
        this.noise({ dur: 1.6, vol: 0.07, freq: 800, endFreq: 5000, type: 'bandpass' });
        break;
      case 'ui':
        this.tone({ freq: 660, endFreq: 760, type: 'sine', dur: 0.07, vol: 0.07 });
        break;
      case 'error':
        this.tone({ freq: 170, endFreq: 140, type: 'triangle', dur: 0.16, vol: 0.12 });
        break;
      default:
    }
  }
}
