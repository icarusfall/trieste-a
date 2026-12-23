// Sound. Music is composed and rendered offline by tools/music (our own synth); everything else — the wind,
// effects, and the babble voices that speak each line syllable by syllable — is synthesised live.
import { clamp } from './util.js';

const VOICES = {
  joyce: { f0: 150, range: 0.38, rate: 1.1, shift: 1.0, wave: 'sawtooth' }, svevo: { f0: 118, range: 0.2, rate: 1.0, shift: 0.97, wave: 'sawtooth' },
  zanetti: { f0: 215, range: 0.28, rate: 1.5, shift: 1.18, wave: 'square' }, police: { f0: 92, range: 0.1, rate: 1.3, shift: 0.9, wave: 'sawtooth', stac: true },
  docker: { f0: 70, range: 0.14, rate: 0.72, shift: 0.8, wave: 'sawtooth' }, marija: { f0: 235, range: 0.42, rate: 1.0, shift: 1.1, wave: 'triangle' },
  tonin: { f0: 340, range: 0.35, rate: 1.55, shift: 1.32, wave: 'square' }, isabel: { f0: 255, range: 0.14, rate: 0.72, shift: 1.05, wave: 'triangle', ghost: true },
  neda: { f0: 262, range: 0.25, rate: 1.25, shift: 1.16, wave: 'triangle', soft: true },
};
const FORM = { a: [800, 1250], e: [480, 1900], i: [300, 2300], o: [500, 900], u: [340, 760] };
const VOW = { a: 'a', à: 'a', á: 'a', ä: 'e', e: 'e', è: 'e', é: 'e', i: 'i', ì: 'i', y: 'i', j: 'i', o: 'o', ò: 'o', ö: 'e', u: 'u', ù: 'u', ü: 'i' };

export class AudioSys {
  constructor() { this.ctx = null; this.vol = { music: 0.7, sfx: 0.8, voice: 0.7 }; this.tracks = {}; this.cur = null; this.want = null; this.voiceNodes = []; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ctx = this.ctx = new C(); this.master = ctx.createGain(); this.master.connect(ctx.destination);
    this.gM = ctx.createGain(); this.gS = ctx.createGain(); this.gV = ctx.createGain(); for (const g of [this.gM, this.gS, this.gV]) g.connect(this.master);
    // a little slapback for the ghost and the bell
    this.echo = ctx.createDelay(1); this.echo.delayTime.value = 0.23; const fb = ctx.createGain(); fb.gain.value = 0.42; this.echo.connect(fb); fb.connect(this.echo); this.echo.connect(this.gV);
    const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.noise = b;
    // wind bed
    const mk = (type, f, q) => { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.gS); s.start(); return { fl, g }; };
    this.w1 = mk('bandpass', 420, 0.7); this.w2 = mk('bandpass', 1500, 9); this.w3 = mk('lowpass', 160, 0.5);
    this.setVol(); if (this.want) this.music(this.want);
  }
  setVol(v) { if (v) Object.assign(this.vol, v); if (!this.ctx) return; this.gM.gain.value = this.vol.music * 0.55; this.gS.gain.value = this.vol.sfx; this.gV.gain.value = this.vol.voice * 0.5; }
  // ---- music ----
  async music(name) {
    this.want = name; if (!this.ctx || this.cur === name) return; const ctx = this.ctx; this.cur = name;
    if (this.src) { const g = this.srcG; g.gain.setTargetAtTime(0, ctx.currentTime, 0.5); const s = this.src; setTimeout(() => { try { s.stop(); } catch { /* */ } }, 2500); this.src = null; }
    if (!name) return;
    let buf = this.tracks[name];
    if (!buf) { try { const r = await fetch('music/' + name + '.mp3'); if (!r.ok) throw 0; buf = await ctx.decodeAudioData(await r.arrayBuffer()); this.tracks[name] = buf; } catch { return; } }
    if (this.cur !== name) return;
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = !/^end/.test(name); const g = ctx.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, ctx.currentTime + 0.2, 0.7); s.connect(g); g.connect(this.gM); s.start(); this.src = s; this.srcG = g;
  }
  preload(names) { if (!this.ctx) return; names.forEach(async (n) => { if (this.tracks[n]) return; try { const r = await fetch('music/' + n + '.mp3'); if (r.ok) this.tracks[n] = await this.ctx.decodeAudioData(await r.arrayBuffer()); } catch { /* */ } }); }
  duck(k) { if (this.srcG) this.srcG.gain.setTargetAtTime(k, this.ctx.currentTime, 0.3); }
  // ---- wind ----
  wind(m, warn, shelter) {
    if (!this.ctx) return; const t = this.ctx.currentTime, k = clamp(m, 0, 1.4);
    this.w1.g.gain.setTargetAtTime(0.03 + k * k * 0.42, t, 0.25); this.w1.fl.frequency.setTargetAtTime(260 + k * 620, t, 0.3);
    this.w2.g.gain.setTargetAtTime((warn ? 0.05 : 0) + Math.max(0, k - 0.6) * 0.16 + shelter * 0.03, t, 0.2); this.w2.fl.frequency.setTargetAtTime(900 + k * 1300 + Math.sin(t * 2.3) * 160, t, 0.15);
    this.w3.g.gain.setTargetAtTime(0.1 + k * 0.5, t, 0.4);
  }
  // ---- effects ----
  sfx(name, vol = 1) {
    const ctx = this.ctx; if (!ctx) return; const t = ctx.currentTime, out = this.gS;
    const tone = (type, f0, f1, dur, g0, delay = 0, dest = out) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + delay); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + delay + dur); g.gain.setValueAtTime(0, t + delay); g.gain.linearRampToValueAtTime(g0 * vol, t + delay + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur); o.connect(g); g.connect(dest); o.start(t + delay); o.stop(t + delay + dur + 0.05); };
    const nz = (type, f, q, dur, g0, delay = 0, f1) => { const s = ctx.createBufferSource(); s.buffer = this.noise; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t + delay); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + delay + dur); fl.Q.value = q; const g = ctx.createGain(); g.gain.setValueAtTime(0, t + delay); g.gain.linearRampToValueAtTime(g0 * vol, t + delay + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur); s.connect(fl); fl.connect(g); g.connect(out); s.start(t + delay, Math.random()); s.stop(t + delay + dur + 0.05); };
    switch (name) {
      case 'tick': nz('bandpass', 3200, 2, 0.03, 0.25); break;
      case 'clack': nz('bandpass', 2400, 1.5, 0.035, 0.6); tone('sine', 190, 90, 0.05, 0.35); break;
      case 'ding': tone('sine', 2093, 2093, 1.1, 0.3); tone('sine', 3140, 3140, 0.7, 0.12); tone('sine', 5270, 5270, 0.3, 0.05); break;
      case 'coin': tone('sine', 1760, 1760, 0.12, 0.22); tone('sine', 2637, 2637, 0.3, 0.22, 0.07); break;
      case 'word': tone('triangle', 660, 660, 0.14, 0.2); tone('triangle', 990, 990, 0.3, 0.2, 0.1); break;
      case 'whoosh': nz('bandpass', 500, 1.2, 0.5, 0.5, 0, 2600); break;
      case 'whistle': for (let i = 0; i < 2; i++) { tone('square', 2750, 2750, 0.32, 0.09, i * 0.42); tone('square', 2900, 2900, 0.32, 0.07, i * 0.42); } break;
      case 'splash': nz('lowpass', 1800, 0.5, 0.6, 0.6, 0, 300); break;
      case 'thud': tone('sine', 120, 40, 0.25, 0.8); nz('lowpass', 500, 0.5, 0.12, 0.5); break;
      case 'paper': nz('highpass', 2500, 0.5, 0.12, 0.25); nz('highpass', 3000, 0.5, 0.1, 0.2, 0.09); break;
      case 'step': nz('bandpass', 900 + Math.random() * 500, 1, 0.05, 0.09); break;
      case 'bell': tone('sine', 220, 220, 3.5, 0.35); tone('sine', 277, 277, 2.6, 0.2); tone('sine', 554, 554, 2.2, 0.15); tone('sine', 660, 655, 1.5, 0.1); break;
      case 'fire': for (let i = 0; i < 14; i++) nz('bandpass', 1200 + Math.random() * 2500, 3, 0.05, 0.3, i * 0.11 + Math.random() * 0.05); nz('lowpass', 400, 0.5, 1.6, 0.25); break;
      case 'bad': tone('sawtooth', 220, 110, 0.3, 0.15); break;
      case 'good': tone('triangle', 523, 523, 0.12, 0.2); tone('triangle', 659, 659, 0.12, 0.2, 0.1); tone('triangle', 784, 784, 0.3, 0.2, 0.2); break;
      case 'gull': for (let i = 0; i < 3; i++) { tone('sawtooth', 1150 - i * 60, 760, 0.24, 0.05, i * 0.3); tone('triangle', 1500 - i * 60, 980, 0.22, 0.07, i * 0.3); } break;
      case 'tram': for (let i = 0; i < 3; i++) { tone('sine', 1320, 1320, 0.5, 0.16, i * 0.17); tone('sine', 2990, 2990, 0.2, 0.07, i * 0.17); } break;
      case 'toot': tone('triangle', 740, 700, 0.7, 0.14); tone('triangle', 932, 890, 0.7, 0.1); nz('bandpass', 1800, 1, 0.7, 0.18); break;
      case 'coo': for (let i = 0; i < 12; i++) nz('bandpass', 700 + Math.random() * 900, 1.5, 0.05, 0.22, i * 0.055); break;
      case 'meow': tone('sawtooth', 520, 760, 0.18, 0.04); tone('sawtooth', 760, 430, 0.4, 0.045, 0.17); break;
      case 'bark': for (let i = 0; i < 2; i++) { tone('sawtooth', 620, 260, 0.09, 0.12, i * 0.2); nz('bandpass', 1100, 2, 0.07, 0.2, i * 0.2); } break;
      default: break;
    }
  }
  // ---- voices: a formant babble shaped by the letters of the line ----
  stopVoice() { for (const n of this.voiceNodes) { try { n.stop(); } catch { /* */ } } this.voiceNodes = []; }
  speak(id, text, lang) {
    const ctx = this.ctx; if (!ctx) return; this.stopVoice(); const v = VOICES[id] || VOICES[this.alias?.[id]] || VOICES.neda; const t0 = ctx.currentTime + 0.03;
    const o = ctx.createOscillator(); o.type = v.wave; const f1 = ctx.createBiquadFilter(), f2 = ctx.createBiquadFilter(); f1.type = f2.type = 'bandpass'; f1.Q.value = 5; f2.Q.value = 7;
    const g = ctx.createGain(); g.gain.value = 0; const g2 = ctx.createGain(); g2.gain.value = 0.6; o.connect(f1); o.connect(f2); f1.connect(g); f2.connect(g2); g2.connect(g);
    const dest = v.ghost ? this.echo : this.gV; g.connect(dest); if (v.ghost) g.connect(this.gV);
    const ns = ctx.createBufferSource(); ns.buffer = this.noise; ns.loop = true; const nf = ctx.createBiquadFilter(); nf.type = 'highpass'; nf.frequency.value = 3200; const ng = ctx.createGain(); ng.gain.value = 0; ns.connect(nf); nf.connect(ng); ng.connect(this.gV);
    const stac = v.stac || lang === 'de', sing = lang === 'it' || lang === 'tr';
    let t = t0, n = 0; const amp = (v.soft ? 0.5 : 1) * (id === 'tonin' ? 1.2 : 1); const s = text.toLowerCase().slice(0, 90); const base = (0.075 / v.rate);
    let phrase = 0;
    for (let i = 0; i < s.length && t - t0 < 5; i++) {
      const c = s[i], vw = VOW[c];
      if (vw) {
        const F = FORM[vw], len = base * (stac ? 0.8 : sing ? 1.15 : 1) * (0.85 + Math.random() * 0.4);
        const mel = sing ? Math.sin(n * 0.9 + phrase) * 0.6 + Math.sin(n * 0.37) * 0.4 : stac ? (n % 3 === 0 ? 0.6 : -0.2) : Math.sin(n * 0.7) * 0.5;
        const f = v.f0 * (1 + v.range * mel) * (1 - phrase * 0.012);
        o.frequency.setTargetAtTime(f, t, 0.012); f1.frequency.setTargetAtTime(F[0] * v.shift, t, 0.01); f2.frequency.setTargetAtTime(F[1] * v.shift, t, 0.01);
        g.gain.setTargetAtTime(0.55 * amp, t, 0.008); g.gain.setTargetAtTime(stac ? 0.05 : 0.22 * amp, t + len * 0.75, 0.012); t += len; n++;
      } else if (c === ' ') { g.gain.setTargetAtTime(0.0, t, 0.015); t += base * 0.55; phrase += 0.6; }
      else if (/[.,!?;:…—]/.test(c)) { g.gain.setTargetAtTime(0, t, 0.02); t += c === ',' ? 0.12 : 0.24; phrase = 0; if (c === '?') o.frequency.setTargetAtTime(v.f0 * (1 + v.range * 1.4), t - 0.3, 0.05); }
      else { // consonant: a dip, and hiss for the sibilants
        g.gain.setTargetAtTime(0.1 * amp, t, 0.006); if (/[sšzžcčfhx]/.test(c)) { ng.gain.setValueAtTime(0.12 * amp * (stac ? 1.5 : 1), t); ng.gain.setTargetAtTime(0, t + 0.03, 0.012); } t += base * (stac ? 0.42 : 0.3);
      }
    }
    g.gain.setTargetAtTime(0, t, 0.03);
    if (v.ghost) { const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.5; lg.gain.value = 9; lfo.connect(lg); lg.connect(o.frequency); lfo.start(t0); lfo.stop(t + 0.3); this.voiceNodes.push(lfo); }
    o.start(t0); o.stop(t + 0.3); ns.start(t0); ns.stop(t + 0.3); this.voiceNodes.push(o, ns);
    return t - t0;
  }
}
