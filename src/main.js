import { Game } from './game.js';
import { input } from './input.js';
import { Bot } from './bot.js';
import { still, KINDS, mesh } from './puppet.js';

async function boot() {
  const msg = document.getElementById('boot-msg');
  try { await Promise.race([Promise.all(['Federo', 'UnifrakturMaguntia', 'Special Elite', 'Alegreya'].map((f) => document.fonts.load(`20px "${f}"`))), new Promise((r) => setTimeout(r, 4000))]); } catch { /* fall back to system faces */ }
  if (msg) msg.textContent = 'Stringing the ropes…';
  await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
  input.init(document.getElementById('gl'));
  const q = new URLSearchParams(location.search);
  const T = window.TT = { ready: false, log: [], frames: [], fps: 0 };
  const G = new Game(); T.G = G; T.kit = { still, KINDS, mesh }; T.renderer = G.R.info.renderer;
  if (q.get('scale')) G.R.setScale(+q.get('scale'));
  let bot = null; if (q.get('bot')) { bot = new Bot(G, q.get('bot')); G.timeScale = +(q.get('speed') || 6); T.bot = bot; }
  G.R.warm({ x: -60, z: 0 });
  T.ready = true;
  const STEP = 1 / 60; let last = performance.now(), acc = 0, fa = 0, fn = 0;
  const loop = (now) => {
    const real = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
    if (T.frames.length < 20000) T.frames.push(real); fa += real; fn++; if (fa >= 0.5) { T.fps = fn / fa; fa = 0; fn = 0; }
    if (G.timeScale === 1 && !bot) { G.step(Math.min(real, 0.05)); input.endFrame(); }
    else { acc = Math.min(acc + real * G.timeScale, 0.5 * G.timeScale); let n = 0; while (acc >= STEP && n++ < 40) { if (bot) bot.update(STEP); G.step(STEP); input.endFrame(); acc -= STEP; } }
    G.render(); requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
boot();
