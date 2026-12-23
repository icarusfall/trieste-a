// Finds surfaces that vanish when seen from behind: stands at many walkable places, looks eight ways, and counts
// pixels where the nearest surface is the culled back of a one-sided material. Saves the worst views as pairs.
// Usage: node tests/backs.mjs [part] [of]     Output: shots/back_*.png     (needs: node tools/serve.mjs 8123)
import { chromium } from 'playwright';
const part = +(process.argv[2] ?? 0), of = +(process.argv[3] ?? 1);
const b = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } }); p.on('pageerror', (e) => console.log('[pageerror]', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('[error]', m.text().slice(0, 300)));
await p.goto('http://localhost:8123/'); await p.waitForFunction(() => window.TT?.ready);
await p.evaluate(async () => {
  const G = TT.G; G.newGame(); for (let i = 0; i < 30 && G.mode !== 'play'; i++) { G.ui.cardNext?.(); await new Promise((q) => setTimeout(q, 60)); } G.S.flags.policeMet = true;
  document.head.insertAdjacentHTML('beforeend', '<style>#ui{opacity:0!important}</style>');
  G.updateCamera = () => { const v = window.VIEW; if (!v) return; const C = G.R.camera; C.position.set(v.x, v.y, v.z); C.lookAt(v.x + Math.sin(v.a), v.y + 0.12, v.z + Math.cos(v.a)); G.focus = { x: v.x, z: v.z }; };
  const src = [], R = G.R, S = R.scene, mk = R.normalMat.constructor; // one material, told apart per mesh by side
  window.SCAN = () => {
    const swap = []; S.traverse((o) => { if (!o.isMesh || !o.material || Array.isArray(o.material) || o === R.sky) return; if (o.material.side !== 0) { swap.push([o, o.material]); o.material = (window.PLAIN ??= new mk({ side: 2 })); return; } swap.push([o, o.material]); o.material = (window.MAG ??= (() => { const m = new mk({ side: 2 }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace(/}\s*$/, ' gl_FragColor = gl_FrontFacing ? vec4(.5,.5,.5,1.) : vec4(1.,0.,1.,1.); }'); }; m.customProgramCacheKey = () => 'mag'; return m; })()); });
    const rt = R.rtNormal, r = R.r; r.setRenderTarget(rt); r.setClearColor(0x808080, 1); r.clear(); const am = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.render(S, R.camera); r.shadowMap.autoUpdate = am;
    const w = rt.width, h = rt.height, px = new Uint8Array(w * h * 4); r.readRenderTargetPixels(rt, 0, 0, w, h, px); r.setRenderTarget(null); for (const [o, m] of swap) o.material = m;
    let n = 0, sx = 0, sy = 0; for (let i = 0; i < px.length; i += 4) if (px[i] > 200 && px[i + 1] < 60 && px[i + 2] > 200) { n++; sx += (i / 4) % w; sy += h - Math.floor(i / 4 / w); }
    return { n, x: n ? (sx / n) | 0 : 0, y: n ? (sy / n) | 0 : 0 };
  };
});
const spots = [[124, -103], [132, -106], [128, -94], [108, -75], [86, -96], [60, -96], [86, -47], [60, -47], [30, -47], [146, -47], [8, -60], [40, -64], [26, -58], [-38, -30], [-56, 20], [-30, 0], [-70, -20], [-88, 0], [-101, 40], [-101, -60], [-101, -140], [-101, 108], [-150, 0], [-180, 0], [-72, -105], [-40, -105], [-60, -131], [-30, -131], [-6, -120], [0, -90], [16, 92], [40, 88], [70, 89], [96, 89], [42, 100], [30, 104], [44, 112], [60, 64], [20, 64], [90, 64], [12, 76], [57, 76], [78, 100], [30, 118], [70, 118], [50, 20], [76, -20], [-14, 30], [10, 30]];
const out = [];
for (const [i, [x, z]] of spots.entries()) {
  if (i % of !== part) continue;
  await p.evaluate(([x, z]) => { const G = TT.G, q = { x, z }; G.city.resolve(q, 0.5); G.player.x = q.x + 30; G.player.z = q.z; G.wind.phase = 'calm'; G.wind.timer = 9; window.VIEW = { x: q.x, y: 0, z: q.z, a: 0 }; }, [x, z]); await p.waitForTimeout(150);
  for (let k = 0; k < 8; k++) { const r = await p.evaluate(async ([k]) => { const G = TT.G; VIEW.a = (k * Math.PI) / 4; const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); }; VIEW.y = 1.9 + (VIEW.z < 64 ? 0 : 9 * sm(64, 150, VIEW.z) * sm(-22, 8, VIEW.x)); await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q))); return SCAN(); }, [k]); if (r.n > 250) out.push({ i, k, px: x, pz: z, vy: await p.evaluate(() => VIEW.y), ...r }); }
}
out.sort((a, c) => c.n - a.n); console.log(out.length + ' views with one-sided surfaces showing their backs'); let s = 0; const seen = {};
for (const o of out) { if (s >= 12) break; if ((seen[o.i] = (seen[o.i] || 0) + 1) > 2) continue; await p.evaluate(([x, z, k, y]) => { const q = { x, z }; TT.G.city.resolve(q, 0.5); Object.assign(VIEW, { x: q.x, y, z: q.z, a: (k * Math.PI) / 4 }); TT.G.player.x = q.x + 30; TT.G.player.z = q.z; }, [o.px, o.pz, o.k, o.vy]); await p.waitForTimeout(250); const f = `shots/back_${part}_${String(s++).padStart(2, '0')}.png`; await p.screenshot({ path: f }); console.log(f, JSON.stringify(o)); }
await b.close();
