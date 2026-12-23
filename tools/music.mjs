// All of the game's music, composed and synthesised here in code. No samples, no recordings.
// node tools/music.mjs  ->  static/music/{title,town,bora,page,endA,endB}.mp3 (via ffmpeg)
// Instruments: a plucked string (Karplus–Strong) for mandolin/tambura, a reed pair for the accordion,
// an odd-harmonic pipe for the clarinet, a decaying additive piano, a tapan drum, and the typewriter itself.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const SR = 44100;
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const hz = (n) => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); const s = NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12; return 440 * 2 ** ((s - 69) / 12); };
const tr = (n, semis) => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(n); const s = NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12 + semis; return 440 * 2 ** ((s - 69) / 12); };
let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

class Track {
  constructor(sec) { this.n = Math.ceil(sec * SR); this.L = new Float32Array(this.n); this.R = new Float32Array(this.n); this.wet = new Float32Array(this.n); }
  add(buf, t, pan = 0, gain = 1, send = 0.25) { const i0 = Math.round(t * SR), gl = gain * Math.cos((pan + 1) * Math.PI / 4), gr = gain * Math.sin((pan + 1) * Math.PI / 4); for (let i = 0; i < buf.length && i0 + i < this.n; i++) { if (i0 + i < 0) continue; const v = buf[i]; this.L[i0 + i] += v * gl; this.R[i0 + i] += v * gr; this.wet[i0 + i] += v * gain * send; } }
  finish(fadeOut = 0) {
    // small room: four combs and two allpasses
    const out = new Float32Array(this.n); const combs = [1557, 1617, 1491, 1422].map((d) => ({ d, b: new Float32Array(d), i: 0, lp: 0 }));
    for (let i = 0; i < this.n; i++) { let s = 0; for (const c of combs) { const y = c.b[c.i]; c.lp = y * 0.72 + c.lp * 0.28; c.b[c.i] = this.wet[i] + c.lp * 0.8; c.i = (c.i + 1) % c.d; s += y; } out[i] = s * 0.25; }
    for (const d of [225, 556]) { const b = new Float32Array(d); let k = 0; for (let i = 0; i < this.n; i++) { const x = out[i], y = b[k]; b[k] = x + y * 0.5; out[i] = y - x * 0.5; k = (k + 1) % d; } }
    let pk = 0; for (let i = 0; i < this.n; i++) { this.L[i] += out[i] * 0.9; this.R[i] += out[(i + 301) % this.n] * 0.9; pk = Math.max(pk, Math.abs(this.L[i]), Math.abs(this.R[i])); }
    const g = 0.82 / (pk || 1), fo = Math.round(fadeOut * SR);
    for (let i = 0; i < this.n; i++) { let e = Math.min(1, i / 400); if (fo && i > this.n - fo) e *= (this.n - i) / fo; this.L[i] = Math.tanh(this.L[i] * g * 1.15) * e; this.R[i] = Math.tanh(this.R[i] * g * 1.15) * e; }
    return this;
  }
  write(name) {
    const dir = 'static/music'; fs.mkdirSync(dir, { recursive: true }); const wav = path.join(dir, name + '.wav'), mp3 = path.join(dir, name + '.mp3');
    const b = Buffer.alloc(44 + this.n * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + this.n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(this.n * 4, 40);
    for (let i = 0; i < this.n; i++) { b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, this.L[i])) * 32000), 44 + i * 4); b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, this.R[i])) * 32000), 46 + i * 4); }
    fs.writeFileSync(wav, b); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', '112k', mp3]); fs.unlinkSync(wav);
    console.log(name + '.mp3', (fs.statSync(mp3).size / 1024).toFixed(0) + ' kB', (this.n / SR).toFixed(1) + ' s');
  }
}

// ---- instruments: each returns a mono Float32Array -------------------------------------------------------------
function pluck(f, dur, vel = 1, bright = 0.5) {
  const N = Math.max(2, Math.round(SR / f)), n = Math.ceil((dur + 0.6) * SR), o = new Float32Array(n), d = new Float32Array(N);
  let lp = 0; for (let i = 0; i < N; i++) { const x = rnd() * 2 - 1; lp = lp + (x - lp) * (0.25 + bright * 0.7); d[i] = lp; }
  { let m = 0; for (let i = 0; i < N; i++) m += d[i]; m /= N; for (let i = 0; i < N; i++) d[i] -= m; } // no DC in the string
  const damp = 0.996 - 30 / (f * 400 + 3000) * 0.4; let k = 0, prev = 0;
  for (let i = 0; i < n; i++) { const y = d[k]; const nx = (y + prev) * 0.5 * (i > dur * SR ? 0.985 : damp); prev = y; d[k] = nx; k = (k + 1) % N; o[i] = y * vel; }
  return o;
}
function mandolin(f, dur, vel = 1) { // tremolo on long notes, as the instrument demands
  if (dur < 0.42) return pluck(f, dur, vel, 0.7);
  const o = new Float32Array(Math.ceil((dur + 0.7) * SR)), step = 0.085; for (let t = 0, i = 0; t < dur - 0.03; t += step, i++) { const p = pluck(f * (1 + (rnd() - 0.5) * 0.003), Math.min(0.3, dur - t), vel * (i ? 0.62 + rnd() * 0.15 : 1), 0.7), i0 = Math.round(t * SR); for (let j = 0; j < p.length && i0 + j < o.length; j++) o[i0 + j] += p[j]; }
  return o;
}
function reed(f, dur, vel = 1) {
  const n = Math.ceil((dur + 0.15) * SR), o = new Float32Array(n); let p1 = rnd(), p2 = rnd(), lp = 0; const f2 = f * 1.006, cut = Math.min(0.5, (f * 5 + 900) / SR * 3);
  for (let i = 0; i < n; i++) { const t = i / SR; p1 = (p1 + f / SR) % 1; p2 = (p2 + f2 / SR) % 1; const x = (p1 * 2 - 1) + (p2 * 2 - 1) * 0.8 + (p1 < 0.5 ? 0.35 : -0.35); lp += (x - lp) * cut; const e = Math.min(1, t / 0.035) * (t > dur ? Math.max(0, 1 - (t - dur) / 0.12) : 1) * (0.86 + 0.14 * Math.sin(t * 34)); o[i] = lp * e * vel * 0.3; }
  return o;
}
function clar(f, dur, vel = 1) {
  const n = Math.ceil((dur + 0.12) * SR), o = new Float32Array(n); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, vib = 1 + Math.sin(t * 33) * 0.006 * Math.min(1, t / 0.25); ph += f * vib / SR * Math.PI * 2; const e = Math.min(1, t / 0.03) * (t > dur ? Math.max(0, 1 - (t - dur) / 0.1) : 1); o[i] = (Math.sin(ph) + 0.42 * Math.sin(3 * ph) + 0.2 * Math.sin(5 * ph) + 0.09 * Math.sin(7 * ph) + 0.05 * Math.sin(2 * ph)) * e * vel * 0.42; }
  return o;
}
function bass(f, dur, vel = 1) { const n = Math.ceil((dur + 0.3) * SR), o = new Float32Array(n); for (let i = 0; i < n; i++) { const t = i / SR, e = Math.min(1, t / 0.006) * Math.exp(-t * 3.2) * (t > dur ? Math.exp(-(t - dur) * 18) : 1), p = t * f * Math.PI * 2; o[i] = (Math.sin(p) + 0.7 * Math.sin(2 * p) * Math.exp(-t * 3) + 0.35 * Math.sin(3 * p) * Math.exp(-t * 6)) * e * vel * 0.36; } return o; }
function piano(f, dur, vel = 1) {
  const n = Math.ceil((dur + 0.9) * SR), o = new Float32Array(n), H = [1, 0.55, 0.3, 0.16, 0.1, 0.05, 0.03];
  for (let i = 0; i < n; i++) { const t = i / SR; let s = 0; for (let h = 0; h < H.length; h++) { const fh = f * (h + 1) * (1 + 0.0004 * h * h); if (fh > 9000) break; s += H[h] * Math.sin(t * fh * Math.PI * 2 + h) * Math.exp(-t * (1.4 + h * 1.5) * (f / 300 + 0.6)); } const e = Math.min(1, t / 0.003) * (t > dur ? Math.exp(-(t - dur) * 14) : 1); o[i] = (s + (rnd() - 0.5) * 0.25 * Math.exp(-t * 180)) * e * vel * 0.45; }
  return o;
}
function dum(vel = 1) { const n = Math.ceil(0.5 * SR), o = new Float32Array(n); let p = 0; for (let i = 0; i < n; i++) { const t = i / SR; p += (52 + 70 * Math.exp(-t * 26)) / SR * Math.PI * 2; o[i] = (Math.sin(p) * Math.exp(-t * 8.5) + (rnd() - 0.5) * 0.5 * Math.exp(-t * 90)) * vel * 0.6; } return o; }
function tek(vel = 1) { const n = Math.ceil(0.09 * SR), o = new Float32Array(n); let bp = 0, lp = 0; for (let i = 0; i < n; i++) { const t = i / SR, x = rnd() * 2 - 1; lp += (x - lp) * 0.6; bp = lp - bp * 0.4; o[i] = bp * Math.exp(-t * 70) * vel * 0.8; } return o; }
function clack(vel = 1) { const n = Math.ceil(0.07 * SR), o = new Float32Array(n); let lp = 0; for (let i = 0; i < n; i++) { const t = i / SR, x = rnd() * 2 - 1; lp += (x - lp) * 0.75; o[i] = ((x - lp) * Math.exp(-t * 160) + Math.sin(t * 2 * Math.PI * 1250) * Math.exp(-t * 120) * 0.5 + Math.sin(t * 2 * Math.PI * 310) * Math.exp(-t * 70) * 0.4) * vel * 0.6; } return o; }
function ding(vel = 1) { const n = Math.ceil(1.6 * SR), o = new Float32Array(n); for (let i = 0; i < n; i++) { const t = i / SR; o[i] = (Math.sin(t * 2 * Math.PI * 2093) + 0.5 * Math.sin(t * 2 * Math.PI * 5274) * Math.exp(-t * 6) + 0.3 * Math.sin(t * 2 * Math.PI * 4186)) * Math.exp(-t * 3.4) * vel * 0.35; } return o; }

// ---- notation ---------------------------------------------------------------------------------------------------
const CH = { Dm: ['D', 'F', 'A'], A7: ['A', 'C#', 'E', 'G'], Gm: ['G', 'Bb', 'D'], F: ['F', 'A', 'C'], C7: ['C', 'E', 'G', 'Bb'], Bb: ['Bb', 'D', 'F'], C: ['C', 'E', 'G'], G7: ['G', 'B', 'D', 'F'], D7: ['D', 'F#', 'A', 'C'], D: ['D', 'F#', 'A'], Am: ['A', 'C', 'E'] };
/** "A4:2 D5:1 r:1" -> [{n, b (start beat), d}] */
function parse(str) { const out = []; let b = 0; for (const tok of str.trim().split(/\s+/)) { const [n, d = '1'] = tok.split(':'); const dur = +d; if (n !== 'r' && n !== '|') out.push({ n, b, d: dur }); if (n !== '|') b += dur; } out.total = b; return out; }
function play(T, notes, inst, { t0 = 0, beat = 0.5, pan = 0, gain = 1, send = 0.25, oct = 0, legato = 0.92, swing = 0, human = 0.008 } = {}) {
  for (const x of notes) { const f = tr(x.n, oct * 12), dur = x.d * beat * legato; let t = t0 + x.b * beat + (rnd() - 0.5) * human; if (swing && Math.abs((x.b * 2) % 2 - 1) < 0.01) t += swing * beat; T.add(inst(f, dur, 0.85 + rnd() * 0.15), t, pan, gain, send); }
}
/** oom-pah accompaniment. pattern: array of 'b' (bass), 'c' (chord), '-' per subdivision of the bar */
function comp(T, chords, { t0 = 0, barBeats = 3, beat = 0.5, pattern = ['b', 'c', 'c'], bassOct = 2, chordOct = 4, bassI = bass, chordI = reed, gainB = 0.7, gainC = 0.28, pan = 0.2, alt = true } = {}) {
  chords.forEach((name, bi) => { const c = CH[name], step = barBeats * beat / pattern.length; pattern.forEach((k, j) => { const t = t0 + bi * barBeats * beat + j * step; if (k === 'b') { const root = (alt && (bi % 2) && j === 0 ? c[2] : c[0]); T.add(bassI(hz(root + bassOct), step * 0.9, 0.9), t, -0.1, gainB, 0.1); } else if (k === 'c') { for (const [i, p] of c.slice(0, 3).entries()) T.add(chordI(hz(p + (chordOct - (NOTE[p[0]] >= 9 ? 1 : 0))), step * 0.5, 0.8), t + i * 0.004, pan, gainC, 0.2); } }); });
}

// ---- the tunes --------------------------------------------------------------------------------------------------
// The errand waltz: the theme of the whole piece. D minor, turning to F and back.
const THEME = parse('A4:2 D5:1 F5:2 E5:1 E5:2 C#5:1 A4:3 A4:2 D5:1 G5:2 F5:1 E5:1 F5:1 E5:1 D5:3 A5:2 F5:1 C5:2 F5:1 G5:2 E5:1 E5:1 D5:1 C5:1 A5:2 F5:1 G5:1 Bb5:1 G5:1 F5:1 E5:1 C#5:1 D5:3');
const THEME_CH = ['Dm', 'Dm', 'A7', 'A7', 'Dm', 'Gm', 'A7', 'Dm', 'F', 'F', 'C7', 'C7', 'F', 'Gm', 'A7', 'Dm'];

function title() {
  const beat = 60 / 92, len = 48 * beat, T = new Track(len * 2 + 3.5);
  play(T, THEME, mandolin, { beat, pan: -0.25, gain: 0.5, send: 0.4 });
  comp(T, THEME_CH, { beat, chordI: (f, d, v) => pluck(f, d, v, 0.4), gainC: 0.22, gainB: 0.55 });
  play(T, THEME, reed, { t0: len, beat, pan: 0.2, gain: 0.55, send: 0.35 }); play(T, THEME, mandolin, { t0: len, beat, pan: -0.3, gain: 0.3, oct: 1, send: 0.4 });
  comp(T, THEME_CH, { t0: len, beat, gainC: 0.2, gainB: 0.6 });
  T.add(pluck(hz('D3'), 2.5, 1, 0.4), len * 2, 0, 0.5, 0.5); T.add(pluck(hz('A3'), 2.5, 1, 0.4), len * 2 + 0.06, 0, 0.4, 0.5); T.add(pluck(hz('D4'), 2.5, 1, 0.4), len * 2 + 0.12, 0, 0.4, 0.5);
  T.finish(1.2).write('title');
}

function town() {
  // a café polka for walking about in: F major, with a turn into the errand's D minor
  const A = parse('F5:.5 A5:.5 C6:.5 A5:.5 F5:.5 A5:.5 C6:1 E5:.5 G5:.5 Bb5:.5 G5:.5 E5:.5 G5:.5 Bb5:1 C6:.5 Bb5:.5 G5:.5 E5:.5 D5:.5 E5:.5 G5:.5 Bb5:.5 A5:.5 C6:.5 A5:.5 F5:.5 F5:1 r:1 D5:.5 F5:.5 Bb5:.5 D6:.5 D6:1 Bb5:1 C6:.5 A5:.5 F5:.5 A5:.5 C6:2 Bb5:.5 G5:.5 E5:.5 G5:.5 Bb5:.5 A5:.5 G5:.5 E5:.5 F5:.5 A5:.5 C6:.5 A5:.5 F5:1 r:1');
  const ACH = ['F', 'F', 'C7', 'C7', 'C7', 'C7', 'F', 'F', 'Bb', 'Bb', 'F', 'F', 'C7', 'C7', 'F', 'F'];
  const B = parse('D5:.5 F5:.5 A5:.5 F5:.5 D5:.5 F5:.5 A5:1 C#5:.5 E5:.5 A5:.5 E5:.5 C#5:.5 E5:.5 G5:1 Bb5:.5 A5:.5 G5:.5 Bb5:.5 A5:.5 F5:.5 D5:.5 F5:.5 E5:.5 G5:.5 F5:.5 E5:.5 D5:1 r:1');
  const BCH = ['Dm', 'Dm', 'A7', 'A7', 'Gm', 'Dm', 'A7', 'Dm'];
  const beat = 60 / 104, la = 32 * beat, lb = 16 * beat, T = new Track(la * 3 + lb + 4.5);
  const pat = { barBeats: 2, beat, pattern: ['b', 'c'], gainC: 0.17, gainB: 0.5 };
  play(T, A, mandolin, { beat, pan: -0.25, gain: 0.42, send: 0.35 }); comp(T, ACH, { ...pat, chordI: (f, d, v) => pluck(f, d, v, 0.35), gainC: 0.2 });
  play(T, A, reed, { t0: la, beat, pan: 0.25, gain: 0.4 }); comp(T, ACH, { ...pat, t0: la });
  play(T, B, clar, { t0: la * 2, beat, pan: -0.1, gain: 0.4, send: 0.4 }); comp(T, BCH, { ...pat, t0: la * 2, chordI: (f, d, v) => pluck(f, d, v, 0.35), gainC: 0.2 });
  play(T, A, mandolin, { t0: la * 2 + lb, beat, pan: -0.25, gain: 0.36, send: 0.35 }); play(T, A, reed, { t0: la * 2 + lb, beat, pan: 0.25, gain: 0.26, oct: -1 }); comp(T, ACH, { ...pat, t0: la * 2 + lb });
  T.finish(1.5).write('town');
}

function bora() {
  // Neda's own music arrives with the wind: 7/8 (3+2+2), D hijaz, tapan and tambura and a clarinet
  const M = parse('D5:3 Eb5:2 F#5:2 G5:3 F#5:2 Eb5:2 D5:3 Eb5:2 D5:2 C5:3 D5:4 F#5:3 G5:2 A5:2 Bb5:3 A5:2 G5:2 F#5:3 G5:2 F#5:2 Eb5:3 D5:4 A5:1 A5:1 Bb5:1 A5:2 G5:2 F#5:1 G5:1 A5:1 G5:2 F#5:2 Eb5:1 F#5:1 G5:1 F#5:2 Eb5:2 D5:3 D5:4 F#5:3 G5:2 A5:2 Bb5:3 A5:2 G5:2 F#5:3 G5:2 F#5:2 Eb5:3 D5:4');
  const e = 60 / 250, bar = 7 * e, bars = 16, T = new Track(bars * bar * 2 + 3.5);
  for (let rep = 0; rep < 2; rep++) {
    const t0 = rep * bars * bar;
    for (let b = 0; b < bars; b++) { const t = t0 + b * bar; T.add(dum(1), t, 0, 0.75, 0.15); T.add(tek(0.9), t + 3 * e, 0.3, 0.5, 0.2); T.add(tek(0.7), t + 5 * e, 0.3, 0.4, 0.2); if (b % 4 === 3) { T.add(tek(0.6), t + 6 * e, 0.3, 0.35, 0.2); T.add(dum(0.6), t + 5 * e, 0, 0.4, 0.1); }
      const dr = [['D3', 0], ['A3', 1.5], ['D3', 3], ['A3', 4], ['D3', 5], ['A3', 6]]; for (const [n, k] of dr) T.add(pluck(hz(n), e * 1.2, 0.8, 0.8), t + k * e, -0.35, 0.3, 0.2);
      if (rep) T.add(reed(hz(b % 8 === 3 || b % 8 === 7 ? 'C3' : 'D3'), bar * 0.95, 0.7), t, 0.1, 0.22, 0.3); }
    play(T, M, rep ? clar : (f, d, v) => pluck(f, d, v, 0.8), { t0, beat: e, pan: rep ? 0.15 : -0.2, gain: rep ? 0.5 : 0.55, send: 0.4, legato: 0.86 });
    if (rep) play(T, M, (f, d, v) => pluck(f, d, v, 0.8), { t0, beat: e, pan: -0.3, gain: 0.3, oct: -1, send: 0.3 });
  }
  T.add(dum(1), bars * bar * 2, 0, 0.8, 0.4);
  T.finish(1.0).write('bora');
}

function pageRag() {
  // Joyce's account, as he would like it remembered: a rag for piano and typewriter
  const MOT = { C: ['E5', 'G5', 'C6', 'E6'], G7: ['D5', 'G5', 'B5', 'D6'], F: ['F5', 'A5', 'C6', 'F6'], A7: ['E5', 'A5', 'C#6', 'E6'], D7: ['F#5', 'A5', 'D6', 'F#6'] };
  const CHS = ['C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'C', 'F', 'F', 'C', 'A7', 'D7', 'G7', 'C', 'C'];
  const beat = 60 / 92, bar = 2 * beat, T = new Track(CHS.length * bar * 2 + 3.5);
  for (let rep = 0; rep < 2; rep++) for (let b = 0; b < CHS.length; b++) {
    const t = (rep * CHS.length + b) * bar, c = CHS[b], m = MOT[c], last = b === CHS.length - 1, half = b === 7;
    const lh = CH[c]; T.add(piano(hz(lh[b % 2 ? 2 : 0] + '2'), beat * 0.5, 0.9), t, -0.2, 0.5, 0.2); for (const p of lh.slice(0, 3)) T.add(piano(hz(p + '3'), beat * 0.3, 0.6), t + beat * 0.5, -0.1, 0.22, 0.2);
    T.add(piano(hz(lh[b % 2 ? 0 : 2] + '2'), beat * 0.5, 0.8), t + beat, -0.2, 0.45, 0.2); for (const p of lh.slice(0, 3)) T.add(piano(hz(p + '3'), beat * 0.3, 0.6), t + beat * 1.5, -0.1, 0.22, 0.2);
    if (last || half) { T.add(piano(hz(m[2]) * (rep ? 1 : 1), beat * 0.9, 1), t, 0.15, 0.5, 0.3); T.add(piano(hz(m[0]), beat * 0.9, 0.9), t + beat, 0.15, 0.45, 0.3); T.add(ding(1), t + beat * 1.5, 0.4, 0.5, 0.4); }
    else { const seq = (b % 4 === 1) ? [[0, 2, .25], [.25, 1, .25], [.5, 2, .25], [.75, 3, .5], [1.25, 2, .25], [1.5, 1, .5]] : [[0, 0, .25], [.25, 1, .25], [.5, 2, .5], [1, 1, .25], [1.25, 2, .25], [1.5, 3, .5]]; for (const [o, k, d] of seq) T.add(piano(hz(m[k]) * (rep && b >= 8 ? 1 : 1), d * beat * 0.95, 0.75 + rnd() * 0.2), t + o * beat + (rnd() - 0.5) * 0.008, 0.15, 0.42, 0.3); }
    for (let k = 0; k < 8; k++) if (!(last || half) || k < 5) { if (rnd() < 0.82) T.add(clack(0.5 + rnd() * 0.5), t + k * beat / 4 + (rnd() - 0.5) * 0.012, 0.5 - rnd() * 0.2, 0.26, 0.15); }
  }
  T.finish(1.0).write('page');
}

function endA() {
  // The Artist: the errand waltz comes home in the major
  const M = parse('A5:2 F5:1 C5:2 F5:1 G5:2 E5:1 E5:1 D5:1 C5:1 A5:2 F5:1 G5:1 Bb5:1 G5:1 F5:1 E5:1 G5:1 F5:3'), C1 = ['F', 'F', 'C7', 'C7', 'F', 'Bb', 'C7', 'F'];
  const beat = 60 / 80, len = 24 * beat, T = new Track(len * 2 + 6);
  play(T, M, mandolin, { beat, pan: -0.2, gain: 0.5, send: 0.45 }); comp(T, C1, { beat, chordI: (f, d, v) => pluck(f, d, v, 0.4), gainC: 0.2, gainB: 0.5 });
  play(T, M, reed, { t0: len, beat, pan: 0.2, gain: 0.5, send: 0.4 }); play(T, M, mandolin, { t0: len, beat, pan: -0.25, gain: 0.32, oct: 1, send: 0.45 }); comp(T, C1, { t0: len, beat, gainC: 0.2, gainB: 0.55 });
  for (let k = 0; k < 14; k++) T.add(clack(0.5 + rnd() * 0.4), len * 2 - 3 * beat + k * 0.21 + rnd() * 0.03, 0.4, 0.18, 0.2);
  ['F3', 'C4', 'F4', 'A4', 'C5', 'F5'].forEach((n, i) => T.add(pluck(hz(n), 3, 1, 0.5), len * 2 + i * 0.09, 0, 0.4, 0.5)); T.add(ding(1), len * 2 + 0.7, 0.3, 0.45, 0.5);
  T.finish(2.5).write('endA');
}

function endB() {
  // The Typist: the same waltz, dictated — pizzicato, with the machine keeping time and a major chord for luck
  const beat = 60 / 116, len = 24 * beat, M = THEME.filter((x) => x.b < 24), T = new Track(len * 2 + 6);
  play(T, M, (f, d, v) => pluck(f, Math.min(d, 0.25), v, 0.6), { beat, pan: -0.2, gain: 0.55, send: 0.35 }); comp(T, THEME_CH.slice(0, 8), { beat, chordI: (f, d, v) => pluck(f, d, v, 0.35), gainC: 0.2, gainB: 0.5 });
  play(T, M, clar, { t0: len, beat, pan: 0.2, gain: 0.42, send: 0.4 }); play(T, M, (f, d, v) => pluck(f, Math.min(d, 0.25), v, 0.6), { t0: len, beat, pan: -0.25, gain: 0.35, send: 0.35 }); comp(T, THEME_CH.slice(0, 8), { t0: len, beat, gainC: 0.18, gainB: 0.55 });
  for (let b = 0; b < 48; b++) for (let k = 0; k < 3; k++) if (rnd() < 0.7) T.add(clack(0.4 + rnd() * 0.5), b * beat + k * beat / 3 + (rnd() - 0.5) * 0.01, 0.45, b < 24 ? 0.14 : 0.22, 0.15);
  ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'].forEach((n, i) => T.add(pluck(hz(n), 3, 1, 0.5), len * 2 + i * 0.07, 0, 0.42, 0.5)); T.add(ding(1), len * 2 + 0.6, 0.3, 0.5, 0.5);
  T.finish(2.5).write('endB');
}

title(); town(); bora(); pageRag(); endA(); endB();
