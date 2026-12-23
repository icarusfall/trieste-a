// Every texture in the game is drawn here, on a 2D canvas, in flat litho colours with a wobbling ink line.
import * as THREE from 'three';
import { mulberry32, lerp } from './util.js';
import { PAL } from './render.js';

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, repeat = false) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function shade(hex, k) { const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); }
function mix(a, b, t) { return '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString(); }

class Pen {
  constructor(ctx, seed = 1, lw = 3) { this.c = ctx; this.r = mulberry32(seed); this.lw = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
  line(x1, y1, x2, y2, w = this.lw, col = PAL.ink) {
    const c = this.c, r = this.r; c.strokeStyle = col; c.lineWidth = w * (0.8 + r() * 0.5);
    const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 40));
    c.beginPath(); c.moveTo(x1, y1);
    for (let i = 1; i <= n; i++) { const t = i / n; c.lineTo(lerp(x1, x2, t) + (r() - 0.5) * w * 0.7, lerp(y1, y2, t) + (r() - 0.5) * w * 0.7); }
    c.stroke();
  }
  rect(x, y, w, h, fill, lw = this.lw, col = PAL.ink) {
    const c = this.c;
    if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
    if (lw > 0) { this.line(x, y, x + w, y, lw, col); this.line(x + w, y, x + w, y + h, lw, col); this.line(x + w, y + h, x, y + h, lw, col); this.line(x, y + h, x, y, lw, col); }
  }
  poly(pts, fill, lw = this.lw, col = PAL.ink) {
    const c = this.c;
    if (fill) { c.fillStyle = fill; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill(); }
    if (lw > 0) for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; this.line(a[0], a[1], b[0], b[1], lw, col); }
  }
  arch(x, y, w, h, fill, lw = this.lw) { // round-headed opening, (x,y) top-left of bounding box
    const c = this.c, r = w / 2;
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + r); c.arc(x + r, y + r, r, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (lw > 0) { c.strokeStyle = PAL.ink; c.lineWidth = lw; c.stroke(); }
  }
}

/** What the shop is selling, in silhouette. */
function wares(ctx, x, base, w, h, k, a, b) {
  const n = 6, u = w / n; ctx.fillStyle = a; ctx.fillRect(x, base - 7, w, 7); const shelf = base - h * 0.5; if (k % 5 !== 1) ctx.fillRect(x, shelf, w, 4);
  const blob = (cx, cy, rx, ry) => { ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.fill(); };
  for (let i = 0; i < n; i++) for (let l = 0; l < 2; l++) {
    const cx = x + (i + 0.5) * u, y = l ? shelf : base - 7; ctx.fillStyle = (i + l) % 3 ? a : b;
    if (k % 5 === 0) { const t = 22 + ((i * 7 + l * 5) % 4) * 5; ctx.fillRect(cx - 6, y - t, 12, t); ctx.fillRect(cx - 2.5, y - t - 9, 5, 10); } // bottles
    else if (k % 5 === 1) { if (l || i % 2) continue; ctx.fillRect(cx + u / 2 - 2, y - 30, 4, 30); ctx.beginPath(); ctx.moveTo(cx + u / 2 - 17, y - 76); ctx.lineTo(cx + u / 2 + 17, y - 76); ctx.lineTo(cx + u / 2 + 8, y - 50); ctx.lineTo(cx + u / 2 + 20, y - 16); ctx.lineTo(cx + u / 2 - 20, y - 16); ctx.lineTo(cx + u / 2 - 8, y - 50); ctx.fill(); blob(cx + u / 2, y - 83, 5, 6); } // dressmaker's dummies
    else if (k % 5 === 2) { blob(cx, y - 12, 12, 2.6); ctx.fillRect(cx - 7, y - 25, 14, 12); ctx.fillRect(cx - 1, y - 11, 2, 11); } // hats on stands
    else if (k % 5 === 3) { if ((i + l) % 2) blob(cx, y - 13, 10, 12); else { ctx.fillRect(cx - 10, y - 20, 20, 20); ctx.beginPath(); ctx.moveTo(cx - 13, y - 20); ctx.lineTo(cx, y - 34); ctx.lineTo(cx + 13, y - 20); ctx.fill(); } } // clocks and vases
    else { for (let j = 0; j < 3; j++) { ctx.fillStyle = (i + j + l) % 2 ? a : b; ctx.fillRect(cx - 11 + j * 7.5, y - 24 - ((i * 3 + j * 5) % 9), 6, 24 + ((i * 3 + j * 5) % 9)); } } // books
  }
}

/** Two bays of a façade. Returns {tex, height (m), bayW (m)}. */
const facadeCache = new Map();
export function facade(style, floors, wall, seed = 1, opts = {}) {
  const key = [style, floors, wall, seed].join('|');
  if (facadeCache.has(key)) return facadeCache.get(key);
  const G = style === 'palazzo' ? 6.2 : style === 'oldtown' ? 3.6 : 5.0, F = style === 'palazzo' ? 4.6 : style === 'oldtown' ? 3.1 : 3.9, C = style === 'oldtown' ? 0.7 : 1.4;
  const Ht = G + floors * F + C, bayW = style === 'palazzo' ? 4.4 : style === 'oldtown' ? 3.0 : 3.5;
  const W = 512, H = 1024, c = canvas(W, H), ctx = c.getContext('2d'), p = new Pen(ctx, seed * 77 + floors, 3.2);
  const r = mulberry32(seed * 131 + 7);
  const Y = (m) => H - (m / Ht) * H, S = H / Ht; // px per metre vertically
  const SX = (W / 2) / bayW;
  const trim = opts.trim || (style === 'oldtown' ? shade(wall, 0.86) : PAL.stone);
  const shutter = opts.shutter || (r() < 0.6 ? PAL.green : r() < 0.5 ? PAL.brown : PAL.slate);
  const shadowCol = 'rgba(70,52,110,0.55)';
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  if (style === 'oldtown') { // peeling plaster
    for (let i = 0; i < 9; i++) { ctx.fillStyle = r() < 0.5 ? shade(wall, 0.9) : mix(wall, PAL.rose, 0.35); const x = r() * W, y = r() * H; ctx.beginPath(); ctx.ellipse(x, y, 30 + r() * 60, 14 + r() * 30, r() * 3, 0, 7); ctx.fill(); }
  }
  // ground floor
  const gTop = Y(G);
  if (style !== 'oldtown') {
    ctx.fillStyle = style === 'secession' ? mix(wall, PAL.stone, 0.5) : trim; ctx.fillRect(0, gTop, W, H - gTop);
    const rows = style === 'palazzo' ? 7 : 6;
    for (let i = 1; i < rows; i++) p.line(0, gTop + ((H - gTop) * i) / rows, W, gTop + ((H - gTop) * i) / rows, 2, shade(trim, 0.62));
  }
  for (let b = 0; b < 2; b++) {
    const x0 = b * (W / 2), cx = x0 + W / 4;
    if (style === 'palazzo') {
      const aw = 2.9 * SX, ah = 4.9 * S;
      p.arch(cx - aw / 2, H - ah, aw, ah, PAL.darkBrown, 4);
      ctx.fillStyle = shadowCol; ctx.fillRect(cx - aw / 2 + 4, H - ah + aw / 2, aw * 0.3, ah - aw / 2);
      p.arch(cx - aw / 2 - 10, H - ah - 10, aw + 20, ah + 10, null, 3);
      p.rect(cx - 14, H - ah - 26, 28, 30, trim, 2.5);
    } else if (style === 'oldtown') {
      if (b === 0) { // low door
        p.rect(cx - 0.6 * SX, Y(2.5), 1.2 * SX, 2.5 * S, PAL.darkBrown, 3.5);
        p.line(cx, Y(2.5), cx, H, 2);
        p.rect(cx - 0.75 * SX, Y(2.75), 1.5 * SX, 0.25 * S, trim, 2.5);
      } else { // barred window
        p.rect(cx - 0.55 * SX, Y(2.4), 1.1 * SX, 1.2 * S, PAL.navy, 3);
        for (let i = 1; i < 4; i++) p.line(cx - 0.55 * SX + (i * 1.1 * SX) / 4, Y(2.4), cx - 0.55 * SX + (i * 1.1 * SX) / 4, Y(1.2), 2);
      }
      ctx.fillStyle = shade(wall, 0.78); ctx.fillRect(x0, Y(0.5), W / 2, 0.5 * S);
    } else {
      // shop front or doorway with fanlight
      const aw = 2.5 * SX, ah = 4.1 * S, wood = b === 0 ? PAL.darkBrown : shade(shutter, 0.8);
      p.rect(cx - aw / 2, H - ah, aw, ah, wood, 4);
      p.rect(cx - aw / 2 + 12, H - ah + 0.9 * S, aw - 24, ah - 0.9 * S - 0.7 * S, b === 0 ? '#2c3c4a' : '#e0b860', 3); wares(ctx, cx - aw / 2 + 14, H - 0.7 * S, aw - 28, ah - 1.6 * S, seed + b * 2 + (style === 'teresian' ? 1 : 0), b === 0 ? '#51677a' : '#6a4a26', b === 0 ? '#6f8791' : '#a8702c');
      ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.moveTo(cx - aw / 2 + 20, H - 0.9 * S); ctx.lineTo(cx - aw / 2 + 60, H - 0.9 * S); ctx.lineTo(cx + 10, H - ah + 1.0 * S); ctx.lineTo(cx - 30, H - ah + 1.0 * S); ctx.fill();
      p.line(cx, H - ah + 0.9 * S, cx, H - 0.7 * S, 2.5);
      p.rect(cx - aw / 2 + 12, H - ah + 10, aw - 24, 0.9 * S - 18, '#3b4f5c', 2.5);
      if (style === 'secession') { ctx.fillStyle = PAL.gold; for (let i = 0; i < 5; i++) ctx.fillRect(cx - 50 + i * 22, H - ah - 22, 12, 12); }
    }
  }
  p.line(0, gTop, W, gTop, 4);
  if (style !== 'oldtown') { ctx.fillStyle = trim; ctx.fillRect(0, gTop - 0.28 * S, W, 0.28 * S); p.line(0, gTop - 0.28 * S, W, gTop - 0.28 * S, 3); ctx.fillStyle = shadowCol; ctx.fillRect(0, gTop, W, 0.14 * S); }
  // upper floors
  for (let f = 0; f < floors; f++) {
    const base = G + f * F;
    for (let b = 0; b < 2; b++) {
      const x0 = b * (W / 2), cx = x0 + W / 4;
      const tall = style === 'palazzo' && f === 0;
      const ww = (style === 'oldtown' ? 1.0 : 1.3) * SX, wh = (tall ? 3.0 : style === 'oldtown' ? 1.5 : 2.1) * S;
      const sill = Y(base + (style === 'oldtown' ? 1.0 : 0.9)), top = sill - wh;
      const jx = style === 'oldtown' ? (r() - 0.5) * 18 : 0, jy = style === 'oldtown' ? (r() - 0.5) * 14 : 0;
      const wx = cx - ww / 2 + jx, wy = top + jy;
      // frame
      p.rect(wx - 9, wy - 9, ww + 18, wh + 18, trim, 3);
      const closed = (b === 1 && f % 2 === 0) || (style === 'oldtown' && r() < 0.4);
      if (style === 'secession' && f === floors - 1) {
        p.arch(wx, wy, ww, wh, PAL.navy, 3);
      } else p.rect(wx, wy, ww, wh, closed ? shutter : PAL.navy, 3);
      if (closed) {
        for (let i = 1; i < 9; i++) p.line(wx + 3, wy + (wh * i) / 9, wx + ww - 3, wy + (wh * i) / 9, 1.6, shade(shutter, 0.6));
        p.line(wx + ww / 2, wy, wx + ww / 2, wy + wh, 2.5);
      } else {
        ctx.fillStyle = 'rgba(190,215,220,0.35)'; ctx.beginPath(); ctx.moveTo(wx + 4, wy + wh * 0.55); ctx.lineTo(wx + ww * 0.6, wy + 4); ctx.lineTo(wx + ww - 4, wy + 4); ctx.lineTo(wx + 4, wy + wh * 0.9); ctx.fill();
        ctx.fillStyle = shadowCol; ctx.fillRect(wx, wy, ww, wh * 0.12);
        p.line(wx + ww / 2, wy, wx + ww / 2, wy + wh, 2.5); p.line(wx, wy + wh * 0.38, wx + ww, wy + wh * 0.38, 2);
        if (style !== 'palazzo' && style !== 'secession') { // open shutters folded back
          const sw = ww * 0.42;
          for (const sx of [wx - sw - 6, wx + ww + 6]) { p.rect(sx, wy, sw, wh, shutter, 2.5); for (let i = 1; i < 8; i++) p.line(sx + 2, wy + (wh * i) / 8, sx + sw - 2, wy + (wh * i) / 8, 1.3, shade(shutter, 0.6)); }
        }
      }
      // sill and head
      p.rect(wx - 16, sill + jy + 6, ww + 32, 0.16 * S, trim, 2.5);
      ctx.fillStyle = shadowCol; ctx.fillRect(wx - 12, sill + jy + 8 + 0.16 * S, ww + 24, 7);
      if (!closed && (style === 'oldtown' || style === 'teresian') && (f * 2 + b + seed) % 3 === 0) { // a window box, or the cat
        const by = sill + jy + 6; if ((f + seed) % 2) { ctx.fillStyle = PAL.terracotta; ctx.fillRect(wx - 4, by - 11, ww + 8, 12); for (let i = 0; i < 7; i++) { ctx.fillStyle = PAL.green; ctx.beginPath(); ctx.arc(wx + (i * ww) / 6, by - 15, 8, 0, 7); ctx.fill(); } for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? PAL.rose : PAL.cream; ctx.beginPath(); ctx.arc(wx + 6 + (i * ww) / 6, by - 19, 3.6, 0, 7); ctx.fill(); } }
        else { ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(wx + ww * 0.7, by - 10, 9, 13, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(wx + ww * 0.7, by - 27, 7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(wx + ww * 0.7 - 7, by - 28); ctx.lineTo(wx + ww * 0.7 - 6, by - 38); ctx.lineTo(wx + ww * 0.7, by - 32); ctx.lineTo(wx + ww * 0.7 + 6, by - 38); ctx.lineTo(wx + ww * 0.7 + 7, by - 28); ctx.fill(); }
      }
      if (style === 'eclectic' || style === 'palazzo') {
        const py = wy - 12;
        if ((f + b) % 2 === 0) p.poly([[wx - 18, py], [wx + ww + 18, py], [cx + jx, py - 0.55 * S]], trim, 3);
        else { ctx.fillStyle = trim; ctx.beginPath(); ctx.ellipse(cx, py, ww / 2 + 18, 0.45 * S, 0, Math.PI, 0); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke(); p.line(wx - 18, py, wx + ww + 18, py, 3); }
      } else if (style === 'teresian') {
        p.rect(wx - 14, wy - 24, ww + 28, 12, trim, 2.5);
      } else if (style === 'secession') {
        ctx.fillStyle = PAL.gold; for (let i = 0; i < 3; i++) { ctx.fillRect(cx - 21 + i * 16, wy - 30, 10, 10); }
        ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) ctx.strokeRect(cx - 21 + i * 16, wy - 30, 10, 10);
      }
      if (tall || (style === 'eclectic' && f === 0 && b === 0)) { // balcony
        const by = sill + 8, bh = 0.95 * S;
        p.rect(wx - 30, by - bh, ww + 60, bh, null, 3);
        for (let i = 0; i <= 8; i++) p.line(wx - 30 + ((ww + 60) * i) / 8, by - bh, wx - 30 + ((ww + 60) * i) / 8, by, 2);
        p.rect(wx - 36, by, ww + 72, 0.2 * S, trim, 3);
        ctx.fillStyle = shadowCol; ctx.fillRect(wx - 30, by + 0.2 * S + 2, ww + 60, 10);
      }
    }
    if (style === 'palazzo' || style === 'eclectic') { const y = Y(base + F) + 4; if (f < floors - 1) { p.line(0, y, W, y, 2.2, shade(wall, 0.6)); } }
    if (style === 'eclectic' || style === 'palazzo') { // pilaster strips at bay edges
      for (const x of [0, W / 2]) { ctx.fillStyle = mix(wall, trim, 0.6); ctx.fillRect(x - 9, Y(base + F), 18, F * S); p.line(x - 9, Y(base + F), x - 9, Y(base), 1.8, shade(wall, 0.55)); p.line(x + 9, Y(base + F), x + 9, Y(base), 1.8, shade(wall, 0.55)); }
      ctx.fillStyle = mix(wall, trim, 0.6); ctx.fillRect(W - 9, Y(base + F), 9, F * S);
    }
  }
  // cornice
  const cy = Y(G + floors * F);
  ctx.fillStyle = trim; ctx.fillRect(0, 0, W, cy);
  if (style === 'secession') { ctx.fillStyle = PAL.gold; for (let x = 8; x < W; x += 32) { ctx.fillRect(x, cy * 0.3, 16, 16); } ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; for (let x = 8; x < W; x += 32) ctx.strokeRect(x, cy * 0.3, 16, 16); }
  else if (style !== 'oldtown') for (let x = 10; x < W; x += 26) { ctx.fillStyle = shade(trim, 0.72); ctx.fillRect(x, cy * 0.45, 12, cy * 0.4); }
  p.line(0, cy, W, cy, 4); p.line(0, cy * 0.35, W, cy * 0.35, 2);
  ctx.fillStyle = shadowCol; ctx.fillRect(0, cy, W, 0.22 * S);
  const out = { tex: tex(c, true), height: Ht, bayW, ground: G };
  facadeCache.set(key, out);
  return out;
}

const paveCache = {};
export function paving(kind) {
  if (paveCache[kind]) return paveCache[kind];
  const S = 512, c = canvas(S, S), ctx = c.getContext('2d'), p = new Pen(ctx, kind.length * 13, 2.4), r = mulberry32(kind.length * 99 + 5);
  const base = { slabs: '#cfc6ae', cobble: '#b3ab98', quay: '#e2dac4', old: '#b9ab92', hall: '#c9a66a', corso: '#bdb49e' }[kind] || '#c8c0aa';
  ctx.fillStyle = base; ctx.fillRect(0, 0, S, S);
  const joint = shade(base, 0.6);
  if (kind === 'slabs' || kind === 'quay' || kind === 'corso') {
    const rows = kind === 'quay' ? 4 : 6, rh = S / rows;
    for (let j = 0; j < rows; j++) {
      const off = (j % 2) * 64; let x = -off;
      while (x < S) { const w = kind === 'quay' ? 170.67 : 128; if (r() < 0.3) { ctx.fillStyle = r() < 0.5 ? shade(base, 0.93) : mix(base, '#d9b9a0', 0.3); ctx.fillRect(x + 2, j * rh + 2, w - 4, rh - 4); } p.line(x, j * rh, x, (j + 1) * rh, 2.2, joint); x += w; }
      p.line(0, j * rh, S, j * rh, 2.4, joint);
    }
  } else if (kind === 'cobble' || kind === 'old') {
    const n = kind === 'old' ? 7 : 10, cs = S / n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i * cs + ((j % 2) * cs) / 2, y = j * cs;
      ctx.fillStyle = r() < 0.35 ? shade(base, 0.88 + r() * 0.08) : r() < 0.2 ? mix(base, PAL.rose, 0.18) : base;
      const d = kind === 'old' ? 5 : 3;
      for (const xx of [x, x - S]) { ctx.beginPath(); ctx.roundRect(xx + d, y + d, cs - d * 2, cs - d * 2, 9); ctx.fill(); ctx.strokeStyle = joint; ctx.lineWidth = 2; ctx.stroke(); }
    }
  } else if (kind === 'hall') { // café parquet / tile chequer
    const n = 8, cs = S / n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { ctx.fillStyle = (i + j) % 2 ? '#3a2a22' : '#e9dcc0'; ctx.fillRect(i * cs, j * cs, cs, cs); }
  }
  const t = tex(c, true);
  paveCache[kind] = t;
  return t;
}

export function roofTex() {
  if (paveCache.roof) return paveCache.roof;
  const S = 256, c = canvas(S, S), ctx = c.getContext('2d'), p = new Pen(ctx, 5, 2), r = mulberry32(8);
  ctx.fillStyle = PAL.terracotta; ctx.fillRect(0, 0, S, S);
  for (let j = 0; j < 8; j++) { for (let i = 0; i < 8; i++) { if (r() < 0.3) { ctx.fillStyle = r() < 0.5 ? shade(PAL.terracotta, 0.85) : mix(PAL.terracotta, PAL.yellow, 0.25); ctx.fillRect(i * 32, j * 32, 32, 32); } } p.line(0, j * 32, S, j * 32, 2.4, shade(PAL.terracotta, 0.5)); }
  for (let i = 0; i < 8; i++) p.line(i * 32, 0, i * 32, S, 1.2, shade(PAL.terracotta, 0.62));
  return (paveCache.roof = tex(c, true));
}

/** Painted signboard. lines: [big, small]. */
/** The wayfinder's handbill: a fat arrow on yellow paper. Up the sheet is forward. */
export function handbill() {
  const c = canvas(128, 176), x = c.getContext('2d'); x.fillStyle = PAL.ink; x.fillRect(0, 0, 128, 176); x.fillStyle = PAL.yellow; x.fillRect(7, 7, 114, 162);
  x.fillStyle = PAL.ink; x.beginPath(); for (const [i, [a, b]] of [[64, 24], [108, 78], [80, 78], [80, 150], [48, 150], [48, 78], [20, 78]].entries()) i ? x.lineTo(a, b) : x.moveTo(a, b); x.closePath(); x.fill(); return tex(c);
}
export function sign(lines, bg = PAL.darkBrown, fg = PAL.gold, w = 512, h = 112) {
  const c = canvas(w, h), ctx = c.getContext('2d'), p = new Pen(ctx, lines[0].length, 4);
  p.rect(2, 2, w - 4, h - 4, bg, 5); p.rect(10, 10, w - 20, h - 20, null, 2, fg);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const big = lines[1] ? h * 0.44 : h * 0.56;
  ctx.font = `${big}px Federo, serif`; fit(ctx, lines[0], w - 40, big, 'Federo, serif');
  ctx.fillText(lines[0], w / 2, lines[1] ? h * 0.38 : h * 0.52);
  if (lines[1]) { ctx.font = `${h * 0.22}px Federo, serif`; fit(ctx, lines[1], w - 40, h * 0.22, 'Federo, serif'); ctx.fillText(lines[1], w / 2, h * 0.76); }
  const t = tex(c); t.userData.board = true; return t; // a sign is a painted board: see board() in render.js
}
function fit(ctx, text, maxW, size, fam) { let s = size; while (ctx.measureText(text).width > maxW && s > 8) { s -= 2; ctx.font = `${s}px ${fam}`; } }

/** Advertising posters pasted on walls: flat colour, one silhouette, big lettering. All original. */
export function poster(kind) {
  const W = 256, H = 384, c = canvas(W, H), ctx = c.getContext('2d'), p = new Pen(ctx, kind.length * 7, 3);
  const T = (txt, y, size, col, fam = 'Federo, serif') => { ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `${size}px ${fam}`; fit(ctx, txt, W - 24, size, fam); ctx.fillText(txt, W / 2, y); };
  if (kind === 'hat') {
    ctx.fillStyle = PAL.vermilion; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(128, 215, 96, 22, -0.08, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(128, 180, 54, 50, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(74, 178, 108, 30);
    ctx.fillStyle = PAL.cream; ctx.fillRect(74, 190, 108, 12);
    ctx.strokeStyle = PAL.cream; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(10, 110 + i * 14); ctx.bezierCurveTo(70, 90 + i * 14, 150, 130 + i * 10, 246, 96 + i * 16); ctx.stroke(); }
    T('CAPPELLI', 44, 46, PAL.cream); T('BORA', 290, 76, PAL.cream); T('restano in testa (forse)', 346, 22, PAL.ink);
  } else if (kind === 'lloyd') {
    ctx.fillStyle = PAL.deepTeal; ctx.fillRect(0, 0, W, H); ctx.fillStyle = PAL.yellow; ctx.beginPath(); ctx.arc(128, 150, 70, 0, 7); ctx.fill();
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.moveTo(40, 220); ctx.lineTo(216, 220); ctx.lineTo(196, 252); ctx.lineTo(60, 252); ctx.fill(); ctx.fillRect(96, 180, 22, 40); ctx.fillRect(136, 172, 22, 48);
    ctx.fillStyle = PAL.vermilion; ctx.fillRect(96, 180, 22, 10); ctx.fillRect(136, 172, 22, 10);
    ctx.fillStyle = PAL.teal; ctx.fillRect(0, 252, W, 132);
    T('LLOYD', 46, 54, PAL.cream); T('AUSTRIACO', 300, 40, PAL.cream); T('Trieste · Bombay · Altrove', 348, 20, PAL.yellow);
  } else if (kind === 'berlitz') {
    ctx.fillStyle = PAL.cream; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PAL.vermilion; ctx.fillRect(0, 0, W, 86); ctx.fillStyle = PAL.ink; ctx.fillRect(0, 300, W, 84);
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(128, 170, 34, 0, 7); ctx.fill(); ctx.fillRect(100, 200, 56, 90);
    ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(116, 168, 9, 0, 7); ctx.arc(140, 168, 9, 0, 7); ctx.fill();
    T('BERLITZ', 46, 50, PAL.cream); T('ENGLISH · INGLESE', 326, 24, PAL.cream); T('Prof. Joyce — paga dopo', 358, 19, PAL.yellow);
  } else if (kind === 'amaro') {
    ctx.fillStyle = PAL.yellow; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PAL.ink; ctx.fillRect(108, 120, 40, 150); ctx.fillRect(118, 90, 20, 40);
    ctx.fillStyle = PAL.vermilion; ctx.fillRect(108, 170, 40, 56);
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(170, 150); ctx.bezierCurveTo(200, 120, 180, 90, 214, 70); ctx.stroke();
    T('L’ULTIMA', 44, 44, PAL.ink); T('SIGARETTA', 312, 44, PAL.vermilion); T('(anche domani)', 352, 22, PAL.ink);
  } else if (kind === 'volta') {
    ctx.fillStyle = PAL.ink; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.moveTo(40, 250); ctx.lineTo(128, 130); ctx.lineTo(216, 250); ctx.fill();
    ctx.fillStyle = PAL.vermilion; ctx.beginPath(); ctx.arc(128, 130, 22, 0, 7); ctx.fill();
    T('CINEMATOGRAFO', 50, 30, PAL.yellow); T('Tutto si muove!', 300, 34, PAL.cream); T('anche senza bora', 344, 22, PAL.vermilion);
  } else if (kind === 'circo') {
    ctx.fillStyle = PAL.teal; ctx.fillRect(0, 0, W, H); ctx.fillStyle = PAL.yellow; for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; ctx.beginPath(); ctx.moveTo(128, 190); ctx.lineTo(128 + Math.cos(a) * 260, 190 + Math.sin(a) * 260); ctx.lineTo(128 + Math.cos(a + 0.26) * 260, 190 + Math.sin(a + 0.26) * 260); ctx.fill(); }
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(150, 150, 17, 0, 7); ctx.fill(); ctx.lineWidth = 17; ctx.strokeStyle = PAL.ink; ctx.beginPath(); ctx.moveTo(142, 168); ctx.lineTo(108, 215); ctx.lineTo(60, 232); ctx.moveTo(108, 215); ctx.lineTo(78, 262); ctx.moveTo(138, 176); ctx.lineTo(196, 170); ctx.moveTo(134, 180); ctx.lineTo(92, 158); ctx.stroke();
    ctx.fillStyle = PAL.cream; ctx.fillRect(0, 0, W, 78); ctx.fillRect(0, 300, W, 84); T('GRAN CIRCO', 42, 40, PAL.ink); T('ACROBATI', 326, 36, PAL.teal); T('(non tutti volontari)', 358, 20, PAL.ink);
  } else if (kind === 'ombrelli') {
    ctx.fillStyle = PAL.paleYellow; ctx.fillRect(0, 0, W, H); ctx.fillStyle = PAL.green; ctx.beginPath(); ctx.moveTo(40, 130); ctx.quadraticCurveTo(128, 250, 216, 110); ctx.quadraticCurveTo(170, 160, 128, 150); ctx.quadraticCurveTo(84, 168, 40, 130); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(128, 120); ctx.lineTo(128, 272); ctx.quadraticCurveTo(128, 292, 106, 284); ctx.stroke();
    T('OMBRELLI', 46, 48, PAL.green); T('MORPURGO', 80, 24, PAL.ink); T('garantiti', 318, 34, PAL.ink); T('fino alla porta', 352, 24, PAL.green);
  } else if (kind === 'sapone') {
    ctx.fillStyle = '#d9a08e'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = PAL.cream; for (const [x, y, r] of [[80, 150, 40], [168, 130, 28], [150, 210, 50], [70, 240, 24], [200, 200, 18]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.stroke(); }
    T('SAPONE', 46, 54, PAL.ink); T('ISTRIA', 306, 52, PAL.cream); T('lava anche i peccati', 350, 21, PAL.ink);
  } else { // kaiser notice
    ctx.fillStyle = PAL.cream; ctx.fillRect(0, 0, W, H); p.rect(8, 8, W - 16, H - 16, null, 4);
    ctx.fillStyle = PAL.ink; ctx.fillRect(96, 40, 64, 50); ctx.fillStyle = PAL.yellow; ctx.fillRect(96, 65, 64, 25);
    T('Kundmachung', 130, 34, PAL.ink, 'UnifrakturMaguntia, serif'); T('AVVISO · RAZGLAS', 170, 22, PAL.ink);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = PAL.grey; ctx.fillRect(30, 200 + i * 17, 196 - (i % 3) * 30, 6); }
  }
  p.rect(1, 1, W - 2, H - 2, null, 4);
  return tex(c);
}

export function clockFace() {
  const S = 256, c = canvas(S, S), ctx = c.getContext('2d');
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(128, 128, 122, 0, 7); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 9; ctx.stroke();
  ctx.fillStyle = PAL.ink; ctx.font = '30px Federo, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = (i / 12) * 6.283; ctx.fillText(s, 128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); });
  return tex(c);
}

/** Gold mosaic frieze (Palazzo del Governo). */
export function mosaic() {
  const W = 512, H = 128, c = canvas(W, H), ctx = c.getContext('2d'), r = mulberry32(3);
  ctx.fillStyle = PAL.gold; ctx.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) { const k = r(); ctx.fillStyle = k < 0.25 ? '#e2c15a' : k < 0.4 ? '#b58a2f' : k < 0.5 ? PAL.teal : k < 0.56 ? PAL.vermilion : PAL.gold; ctx.fillRect(x + 1, y + 1, 6, 6); }
  ctx.fillStyle = PAL.ink; for (let x = 0; x < W; x += 64) { ctx.fillRect(x + 20, 40, 24, 48); ctx.fillStyle = PAL.cream; ctx.fillRect(x + 26, 46, 12, 12); ctx.fillStyle = PAL.ink; }
  return tex(c, true);
}

export function stripes(a = PAL.vermilion, b = PAL.cream, n = 8) {
  const c = canvas(128, 64), ctx = c.getContext('2d');
  for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? a : b; ctx.fillRect((i * 128) / n, 0, 128 / n + 1, 64); }
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.strokeRect(1, 1, 126, 62);
  return tex(c);
}

export function flagTex(kind) {
  const c = canvas(192, 128), ctx = c.getContext('2d');
  if (kind === 'habsburg') { ctx.fillStyle = PAL.black; ctx.fillRect(0, 0, 192, 64); ctx.fillStyle = PAL.yellow; ctx.fillRect(0, 64, 192, 64); }
  else { // Trieste: white halberd on red
    ctx.fillStyle = PAL.vermilion; ctx.fillRect(0, 0, 192, 128); ctx.fillStyle = PAL.white;
    // the alabarda: a lance head with two hooked blades, on a short shaft
    ctx.beginPath(); ctx.moveTo(96, 8); ctx.quadraticCurveTo(110, 34, 101, 56); ctx.lineTo(91, 56); ctx.quadraticCurveTo(82, 34, 96, 8); ctx.fill();
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(96, 60); ctx.quadraticCurveTo(96 + sx * 16, 78, 96 + sx * 40, 62); ctx.quadraticCurveTo(96 + sx * 50, 50, 96 + sx * 42, 34); ctx.quadraticCurveTo(96 + sx * 38, 52, 96 + sx * 26, 56); ctx.quadraticCurveTo(96 + sx * 10, 58, 96, 60); ctx.fill(); }
    ctx.fillRect(92, 54, 8, 58); ctx.beginPath(); ctx.moveTo(84, 118); ctx.lineTo(96, 104); ctx.lineTo(108, 118); ctx.fill(); ctx.fillRect(86, 72, 20, 5);
  }
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.strokeRect(1, 1, 190, 126);
  return tex(c);
}

/** A typed manuscript page / newspaper / pawn ticket for flying paper. */
export function paperTex(kind = 'page') {
  const c = canvas(128, 176), ctx = c.getContext('2d'), r = mulberry32(kind.length + 2);
  ctx.fillStyle = kind === 'news' ? '#e4dcc4' : kind === 'ticket' ? '#e9c36a' : PAL.cream; ctx.fillRect(0, 0, 128, 176);
  ctx.fillStyle = PAL.ink;
  if (kind === 'news') { ctx.fillRect(10, 10, 108, 18); for (let j = 0; j < 14; j++) for (let k = 0; k < 2; k++) ctx.fillRect(10 + k * 56, 38 + j * 9, 30 + r() * 20, 3); }
  else if (kind === 'ticket') { ctx.font = '40px Federo, serif'; ctx.textAlign = 'center'; ctx.fillText('N°', 64, 60); ctx.fillText('1904', 64, 110); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 5; ctx.strokeRect(8, 8, 112, 160); }
  else for (let j = 0; j < 17; j++) { let x = 12; while (x < 108) { const w = 6 + r() * 16; if (r() < 0.9) ctx.fillRect(x, 14 + j * 9, w, 3); x += w + 5; } }
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.strokeRect(1, 1, 126, 174);
  return tex(c);
}

/** Soft round blob used for dust and smoke puffs. */
export function puffTex() {
  const c = canvas(64, 64), ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(32, 32, 26, 0, 7); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.stroke();
  return tex(c);
}

/** Café wall: Secession leaf frieze in coffee browns and gold, original pattern. */
export function cafeWall() {
  const W = 512, H = 512, c = canvas(W, H), ctx = c.getContext('2d'), p = new Pen(ctx, 4, 3);
  ctx.fillStyle = '#5a3a28'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#3d281d'; ctx.fillRect(0, 300, W, 212); p.line(0, 300, W, 300, 4);
  for (let i = 0; i < 8; i++) { p.rect(i * 64 + 6, 312, 52, 190, '#4a3023', 2.5); }
  ctx.fillStyle = PAL.gold; ctx.fillRect(0, 60, W, 10); ctx.fillRect(0, 240, W, 10);
  for (let i = 0; i < 8; i++) {
    const x = i * 64 + 32;
    ctx.fillStyle = i % 2 ? PAL.gold : '#8fa068';
    ctx.beginPath(); ctx.ellipse(x - 12, 130, 10, 26, -0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + 12, 130, 10, 26, 0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, 190, 10, 26, 0, 0, 7); ctx.fill();
    ctx.fillStyle = PAL.vermilion; ctx.beginPath(); ctx.arc(x, 152, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, 100); ctx.lineTo(x, 226); ctx.stroke();
  }
  for (let x = 0; x < W; x += 32) { ctx.fillStyle = (x / 32) % 2 ? PAL.gold : PAL.ink; ctx.fillRect(x, 20, 32, 16); ctx.fillStyle = (x / 32) % 2 ? PAL.ink : PAL.gold; ctx.fillRect(x, 36, 32, 16); }
  return tex(c, true);
}
