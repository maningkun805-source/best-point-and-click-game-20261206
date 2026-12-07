// All sound is synthesised live with WebAudio — no audio files, no network.
// Each effect is a short envelope over oscillators or filtered noise.
let ctx = null;
let muted = false;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0, slideTo = null) {
  const ac = audio();
  if (!ac || muted) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(dur, gain = 0.1, filterFreq = 1200, when = 0) {
  const ac = audio();
  if (!ac || muted) return;
  const t0 = ac.currentTime + when;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = filterFreq;
  const g = ac.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(g).connect(ac.destination);
  src.start(t0);
}

export const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.08); },
  step() { noise(0.05, 0.05, 500); },
  locked() { tone(140, 0.12, 'square', 0.07); tone(110, 0.16, 'square', 0.07, 0.1); },
  jingle() { tone(1320, 0.08, 'triangle', 0.09); tone(1760, 0.1, 'triangle', 0.09, 0.07); tone(2093, 0.14, 'triangle', 0.08, 0.14); },
  // The gull's cry: two descending squawks.
  caw() { tone(920, 0.16, 'sawtooth', 0.05, 0, 520); tone(880, 0.2, 'sawtooth', 0.05, 0.18, 460); },
  creak() { noise(0.5, 0.09, 700); tone(90, 0.5, 'sawtooth', 0.04, 0, 60); },
  pour() { noise(0.7, 0.06, 2400); },
  ignite() { noise(0.9, 0.12, 900); tone(220, 0.9, 'sine', 0.06, 0.05, 440); },
  // The supply ship's horn, low and far away, when the light comes on.
  horn() { tone(98, 1.4, 'sine', 0.14); tone(147, 1.4, 'sine', 0.08); tone(98, 1.2, 'sine', 0.12, 1.5); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, 'triangle', 0.1, i * 0.13)); },
};

export function toggleMute() { muted = !muted; return muted; }
