// Tiny procedural audio engine: cartoon SFX + a bouncy diner loop, no audio files.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.step = 0;
    this.timer = null;
    this.musicEnabled = false;
    this.noiseBuffer = null;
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
    } catch {
      return;
    }
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.55;
    this.master.connect(this.ctx.destination);

    // short white-noise buffer for sizzles and hisses
    const len = Math.floor(this.ctx.sampleRate * 0.45);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.55, this.ctx.currentTime, 0.02);
    }
  }

  tone(freq, dur = 0.15, { type = 'sine', vol = 0.25, delay = 0, slideTo = null } = {}) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  noise(dur = 0.2, { vol = 0.18, delay = 0, freq = 2600, q = 0.8, slideTo = null } = {}) {
    if (!this.ctx || this.muted || !this.noiseBuffer) return;
    const t0 = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, t0);
    filter.Q.value = q;
    if (slideTo) filter.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(gain).connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  sfx(name) {
    if (!this.ctx) return;
    switch (name) {
      case 'click':
        this.tone(540, 0.06, { type: 'triangle', vol: 0.16 });
        break;
      case 'select':
        this.tone(660, 0.08, { type: 'triangle', vol: 0.18 });
        this.tone(880, 0.1, { type: 'triangle', vol: 0.16, delay: 0.06 });
        break;
      case 'start':
        [392, 523, 659, 784].forEach((f, i) => this.tone(f, 0.16, { type: 'triangle', vol: 0.22, delay: i * 0.075 }));
        break;
      case 'cook':
        this.noise(0.22, { vol: 0.14, freq: 3200, slideTo: 1800 });
        this.tone(240, 0.1, { type: 'sine', vol: 0.14, slideTo: 340 });
        break;
      case 'pickup':
        this.tone(660, 0.09, { type: 'triangle', vol: 0.2 });
        this.tone(990, 0.12, { type: 'triangle', vol: 0.18, delay: 0.055 });
        break;
      case 'ready':
        this.tone(880, 0.13, { type: 'sine', vol: 0.24 });
        this.tone(1318, 0.24, { type: 'sine', vol: 0.2, delay: 0.1 });
        break;
      case 'fresh':
        this.tone(1175, 0.08, { type: 'triangle', vol: 0.18 });
        this.tone(1568, 0.14, { type: 'triangle', vol: 0.18, delay: 0.06 });
        break;
      case 'serve':
        this.tone(740, 0.07, { type: 'square', vol: 0.1 });
        this.tone(988, 0.13, { type: 'triangle', vol: 0.22, delay: 0.05 });
        break;
      case 'complete':
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.17, { type: 'triangle', vol: 0.22, delay: i * 0.07 }));
        this.tone(1568, 0.28, { type: 'sine', vol: 0.13, delay: 0.3 });
        break;
      case 'wrong':
        this.tone(200, 0.14, { type: 'sawtooth', vol: 0.12, slideTo: 140 });
        this.tone(150, 0.16, { type: 'sawtooth', vol: 0.1, delay: 0.09, slideTo: 110 });
        break;
      case 'burn':
        this.noise(0.5, { vol: 0.18, freq: 1200, slideTo: 500 });
        this.tone(180, 0.3, { type: 'sawtooth', vol: 0.1, slideTo: 80, delay: 0.08 });
        break;
      case 'scrap':
        this.noise(0.16, { vol: 0.14, freq: 700 });
        this.tone(300, 0.1, { type: 'triangle', vol: 0.12, slideTo: 420 });
        break;
      case 'lost':
        this.tone(392, 0.18, { type: 'triangle', vol: 0.2, slideTo: 330 });
        this.tone(294, 0.2, { type: 'triangle', vol: 0.18, delay: 0.14, slideTo: 220 });
        this.tone(196, 0.34, { type: 'triangle', vol: 0.18, delay: 0.28, slideTo: 130 });
        break;
      case 'win':
        [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => this.tone(f, 0.22, { type: 'triangle', vol: 0.22, delay: i * 0.09 }));
        [262, 330, 392].forEach((f) => this.tone(f, 0.7, { type: 'sine', vol: 0.12, delay: 0.55 }));
        break;
      case 'fail':
        [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0.26, { type: 'triangle', vol: 0.2, delay: i * 0.15, slideTo: f * 0.9 }));
        break;
      case 'buy':
        [784, 1047, 1319].forEach((f, i) => this.tone(f, 0.12, { type: 'triangle', vol: 0.2, delay: i * 0.055 }));
        this.noise(0.1, { vol: 0.08, freq: 5200, q: 1.2 });
        this.tone(1568, 0.22, { type: 'sine', vol: 0.16, delay: 0.17 });
        break;
      case 'travel':
        this.noise(0.34, { vol: 0.12, freq: 500, q: 0.7, slideTo: 2800 });
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.16, { type: 'triangle', vol: 0.18, delay: 0.16 + i * 0.07 }));
        break;
      default:
        break;
    }
  }

  startMusic() {
    this.init();
    if (!this.ctx || this.timer) return;
    this.musicEnabled = true;
    const melody = [
      523, 0, 659, 523, 784, 0, 659, 0,
      587, 0, 698, 587, 880, 0, 784, 0,
      659, 0, 784, 659, 988, 0, 880, 659,
      784, 698, 659, 587, 523, 0, 0, 0,
      523, 0, 659, 523, 784, 0, 988, 784,
      880, 0, 784, 698, 659, 0, 587, 0,
      523, 659, 784, 880, 1047, 0, 880, 784,
      659, 587, 523, 392, 523, 0, 0, 0,
    ];
    const bass = [131, 0, 196, 0, 147, 0, 196, 0, 165, 0, 220, 0, 175, 0, 196, 0];
    const stepMs = 142;
    this.timer = setInterval(() => {
      if (!this.musicEnabled || this.muted || !this.ctx) return;
      if (this.ctx.state === 'suspended') return;
      const s = this.step % melody.length;
      const m = melody[s];
      if (m) {
        this.tone(m, 0.16, { type: 'triangle', vol: 0.055 });
        this.tone(m * 2, 0.09, { type: 'sine', vol: 0.02 });
      }
      const b = bass[this.step % bass.length];
      if (b) this.tone(b, 0.24, { type: 'sine', vol: 0.095 });
      if (s % 4 === 2) this.noise(0.035, { vol: 0.025, freq: 6500, q: 1.4 });
      this.step++;
    }, stepMs);
  }
}
