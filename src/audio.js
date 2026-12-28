// Procedural Web Audio: a jaunty farmhouse hoedown plus every squawk, ding and swoosh.

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);

const CHORDS = [
  [55, 59, 62], // G
  [55, 60, 64], // C
  [55, 59, 62], // G
  [57, 62, 66], // D
];
const BASS_ROOTS = [43, 48, 43, 50]; // G2 C3 G2 D3
const MELODY = [
  74, 71, 67, 71, 74, 76, 74, 71,
  76, 72, 67, 72, 76, 79, 76, 72,
  74, 71, 67, 71, 74, 79, 78, 74,
  76, 74, 69, 74, 78, 81, 78, 74,
];

const MUSIC_LEVELS = {
  off: 0,
  title: 0.22,
  playing: 0.82,
  paused: 0.26,
  ended: 0.2,
};

export class GameAudio {
  constructor(muted = false) {
    this.muted = muted;
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.noiseBuffer = null;
    this.timer = null;
    this.step = 0;
    this.nextNoteTime = 0;
    this.musicStarted = false;
    this.mode = 'off';
    this.cornStep = 0;
  }

  ensure() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      this.ctx = new AC();
    } catch {
      return null;
    }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.74;
    this.master.connect(ctx.destination);

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = 0;
    this.musicGain.connect(this.master);

    this.sfxGain = ctx.createGain();
    this.sfxGain.gain.value = 0.9;
    this.sfxGain.connect(this.master);

    // 1.2 seconds of white noise, reused by percussion and whooshes
    const len = Math.floor(ctx.sampleRate * 1.2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
    return ctx;
  }

  unlock() {
    const ctx = this.ensure();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(muted ? 0 : 0.74, t, 0.02);
    }
    if (!muted) this.unlock();
  }

  setMode(mode) {
    this.mode = mode;
    if (!this.ctx || !this.musicGain) return;
    const t = this.ctx.currentTime;
    const level = MUSIC_LEVELS[mode] ?? 0;
    this.musicGain.gain.cancelScheduledValues(t);
    this.musicGain.gain.setTargetAtTime(level, t, 0.12);
  }

  // -------------------------------------------------------------------------
  // Synth helpers
  // -------------------------------------------------------------------------

  tone({ freq, start, dur, type = 'triangle', vol = 0.12, slideTo = null, attack = 0.006, dest = null, detune = 0 }) {
    const ctx = this.ctx;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), start + dur);
    osc.detune.value = detune;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g);
    g.connect(dest || this.sfxGain);
    osc.start(start);
    osc.stop(start + dur + 0.03);
  }

  noise({ start, dur, vol = 0.12, f0 = 1200, f1 = null, type = 'bandpass', q = 0.9, dest = null, attack = 0.005 }) {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filt = ctx.createBiquadFilter();
    filt.type = type;
    filt.frequency.setValueAtTime(f0, start);
    if (f1) filt.frequency.exponentialRampToValueAtTime(Math.max(30, f1), start + dur);
    filt.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(dest || this.sfxGain);
    src.start(start, Math.random() * 0.4, dur + 0.04);
  }

  // -------------------------------------------------------------------------
  // Music
  // -------------------------------------------------------------------------

  startMusic() {
    const ctx = this.ensure();
    if (!ctx || this.musicStarted) {
      this.setMode('playing');
      return;
    }
    this.musicStarted = true;
    this.step = 0;
    this.nextNoteTime = ctx.currentTime + 0.08;
    this.setMode(this.mode === 'off' ? 'playing' : this.mode);
    this.timer = window.setInterval(() => this.schedule(), 40);
  }

  stopMusic() {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    this.musicStarted = false;
    this.setMode('off');
  }

  schedule() {
    const ctx = this.ctx;
    if (!ctx) return;
    if (ctx.state !== 'running') return;
    if (this.nextNoteTime < ctx.currentTime - 0.25) this.nextNoteTime = ctx.currentTime + 0.05;
    const eighth = 60 / 128 / 2;
    while (this.nextNoteTime < ctx.currentTime + 0.16) {
      this.scheduleStep(this.step, this.nextNoteTime, eighth);
      this.step = (this.step + 1) % MELODY.length;
      this.nextNoteTime += eighth;
    }
  }

  scheduleStep(step, time, eighth) {
    const dest = this.musicGain;
    const bar = Math.floor(step / 8);
    const s = step % 8;
    const root = BASS_ROOTS[bar];
    const swing = s % 2 === 1 ? eighth * 0.12 : 0;

    // upright bass bounce
    const bassPat = [0, 0, 7, 0, 0, 12, 7, 7];
    this.tone({
      freq: NOTE(root + bassPat[s]),
      start: time + swing,
      dur: eighth * 0.88,
      type: 'triangle',
      vol: 0.17,
      dest,
    });
    // soft pluck harmonic
    this.tone({
      freq: NOTE(root + bassPat[s] + 12),
      start: time + swing,
      dur: eighth * 0.45,
      type: 'sawtooth',
      vol: 0.018,
      dest,
    });

    // ukulele-ish offbeat chord chops
    if (s % 2 === 1) {
      for (let i = 0; i < 3; i++) {
        this.tone({
          freq: NOTE(CHORDS[bar][i] + 12),
          start: time + swing + i * 0.011,
          dur: 0.15,
          type: 'triangle',
          vol: 0.036,
          dest,
        });
      }
    }

    // lead melody
    const lead = MELODY[step];
    this.tone({
      freq: NOTE(lead),
      start: time + swing,
      dur: eighth * 0.82,
      type: 'triangle',
      vol: 0.072,
      dest,
    });
    this.tone({
      freq: NOTE(lead + 12),
      start: time + swing,
      dur: eighth * 0.5,
      type: 'sine',
      vol: 0.022,
      dest,
    });

    // foot-stomping percussion
    if (s === 0 || s === 4 || s === 3) {
      this.tone({
        freq: 120,
        slideTo: 46,
        start: time,
        dur: 0.15,
        type: 'sine',
        vol: s === 3 ? 0.13 : 0.22,
        dest,
      });
    }
    if (s === 2 || s === 6) {
      this.noise({ start: time, dur: 0.11, vol: 0.075, f0: 1900, q: 0.7, dest });
      this.tone({ freq: 175, slideTo: 110, start: time, dur: 0.09, type: 'triangle', vol: 0.06, dest });
    }
    // shaker on every eighth
    this.noise({
      start: time + swing,
      dur: 0.045,
      vol: s % 2 === 0 ? 0.022 : 0.036,
      f0: 6500,
      type: 'highpass',
      q: 0.5,
      dest,
    });
  }

  // -------------------------------------------------------------------------
  // Sound effects
  // -------------------------------------------------------------------------

  sfx(name) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const t = ctx.currentTime + 0.005;
    switch (name) {
      case 'click':
        this.tone({ freq: 540, slideTo: 760, start: t, dur: 0.07, type: 'square', vol: 0.055 });
        break;
      case 'jump':
        this.tone({ freq: 310, slideTo: 690, start: t, dur: 0.16, type: 'triangle', vol: 0.16 });
        this.tone({ freq: 155, slideTo: 345, start: t, dur: 0.13, type: 'square', vol: 0.034 });
        this.noise({ start: t, dur: 0.09, vol: 0.036, f0: 900, f1: 2200 });
        break;
      case 'doubleJump':
        this.tone({ freq: 520, slideTo: 1120, start: t, dur: 0.15, type: 'triangle', vol: 0.14 });
        this.tone({ freq: 780, slideTo: 1400, start: t + 0.04, dur: 0.12, type: 'sine', vol: 0.08 });
        this.noise({ start: t, dur: 0.13, vol: 0.075, f0: 2400, f1: 900, q: 0.7 });
        break;
      case 'dash':
        this.noise({ start: t, dur: 0.34, vol: 0.28, f0: 2200, f1: 240, q: 1.1 });
        this.noise({ start: t + 0.03, dur: 0.2, vol: 0.12, f0: 700, f1: 1800, q: 0.8 });
        this.tone({ freq: 210, slideTo: 88, start: t, dur: 0.28, type: 'sawtooth', vol: 0.08 });
        this.tone({ freq: 920, slideTo: 1620, start: t, dur: 0.11, type: 'triangle', vol: 0.085 });
        break;
      case 'corn': {
        const notes = [74, 76, 79, 81, 83, 86];
        const n = notes[this.cornStep % notes.length];
        this.cornStep++;
        this.tone({ freq: NOTE(n), start: t, dur: 0.1, type: 'triangle', vol: 0.13 });
        this.tone({ freq: NOTE(n + 12), start: t, dur: 0.08, type: 'sine', vol: 0.06 });
        break;
      }
      case 'egg':
        [74, 78, 81, 86, 90].forEach((n, i) => {
          this.tone({ freq: NOTE(n), start: t + i * 0.055, dur: 0.2, type: 'triangle', vol: 0.15 });
          this.tone({ freq: NOTE(n + 12), start: t + i * 0.055, dur: 0.12, type: 'sine', vol: 0.05 });
        });
        this.noise({ start: t, dur: 0.32, vol: 0.035, f0: 6000, type: 'highpass' });
        break;
      case 'feather':
        [81, 86, 90, 93].forEach((n, i) => {
          this.tone({ freq: NOTE(n), start: t + i * 0.045, dur: 0.28, type: 'sine', vol: 0.105 });
        });
        this.noise({ start: t, dur: 0.3, vol: 0.04, f0: 5200, type: 'highpass' });
        break;
      case 'smash':
        this.noise({ start: t, dur: 0.18, vol: 0.2, f0: 520, f1: 180, type: 'lowpass', q: 0.6 });
        this.tone({ freq: 190, slideTo: 82, start: t, dur: 0.16, type: 'square', vol: 0.1 });
        this.tone({ freq: 720, slideTo: 1240, start: t + 0.02, dur: 0.09, type: 'triangle', vol: 0.09 });
        break;
      case 'hurt':
        this.tone({ freq: 200, slideTo: 64, start: t, dur: 0.3, type: 'sawtooth', vol: 0.18 });
        this.tone({ freq: 300, slideTo: 90, start: t + 0.02, dur: 0.22, type: 'square', vol: 0.06 });
        this.noise({ start: t, dur: 0.2, vol: 0.17, f0: 520, f1: 140, type: 'lowpass' });
        break;
      case 'shield':
        [92, 96, 88].forEach((n, i) => this.tone({ freq: NOTE(n), start: t + i * 0.035, dur: 0.25, type: 'triangle', vol: 0.11 }));
        this.noise({ start: t, dur: 0.22, vol: 0.09, f0: 3600, f1: 1300, q: 1.2 });
        break;
      case 'caught':
        [62, 57, 53, 48].forEach((n, i) => {
          this.tone({ freq: NOTE(n), start: t + i * 0.14, dur: 0.22, type: 'sawtooth', vol: 0.12 });
          this.tone({ freq: NOTE(n - 12), start: t + i * 0.14, dur: 0.24, type: 'triangle', vol: 0.15 });
        });
        this.tone({ freq: 150, slideTo: 52, start: t + 0.62, dur: 0.5, type: 'sawtooth', vol: 0.16 });
        break;
      case 'win':
        [67, 72, 76, 79, 84, 79, 84, 88].forEach((n, i) => {
          this.tone({ freq: NOTE(n), start: t + i * 0.09, dur: i === 7 ? 0.7 : 0.2, type: 'triangle', vol: 0.15 });
          this.tone({ freq: NOTE(n - 12), start: t + i * 0.09, dur: 0.2, type: 'square', vol: 0.032 });
        });
        [67, 72, 76, 79].forEach((n) =>
          this.tone({ freq: NOTE(n), start: t + 0.72, dur: 0.85, type: 'triangle', vol: 0.08 }),
        );
        this.noise({ start: t + 0.7, dur: 0.5, vol: 0.05, f0: 5000, type: 'highpass' });
        break;
      case 'milestone':
        this.tone({ freq: NOTE(79), start: t, dur: 0.22, type: 'triangle', vol: 0.12 });
        this.tone({ freq: NOTE(86), start: t + 0.11, dur: 0.34, type: 'triangle', vol: 0.12 });
        break;
      case 'charge':
        this.tone({ freq: NOTE(84), slideTo: NOTE(91), start: t, dur: 0.11, type: 'triangle', vol: 0.085 });
        break;
      case 'how':
        this.tone({ freq: NOTE(72), slideTo: NOTE(79), start: t, dur: 0.09, type: 'triangle', vol: 0.08 });
        break;
      default:
        break;
    }
  }
}
