// A parade of every background figure, standing and seated, from the front, side and back. Output: shots/lineup_*.png
import { chromium } from 'playwright';
const b = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] });
const p = await b.newPage({ viewport: { width: 1920, height: 540 } }); p.on('pageerror', (e) => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/'); await p.waitForFunction(() => window.TT?.ready);
await p.evaluate(async () => { const G = TT.G; G.newGame(); for (let i = 0; i < 30 && G.mode !== 'play'; i++) { G.ui.cardNext?.(); await new Promise((q) => setTimeout(q, 60)); } G.S.flags.policeMet = true; document.head.insertAdjacentHTML('beforeend', '<style>#ui{opacity:0!important}</style>'); G.wind.phase = 'calm'; G.wind.timer = 60; G.player.x = 124; G.player.z = -120;
  const { still, KINDS, mesh } = TT.kit, S = G.R.scene; window.ROW = []; G.updateCamera = () => { const C = G.R.camera, v = window.V || { x: -150, k: 0 }; C.position.set(-160 + v.k * 12, 1.7, 18.5); C.lookAt(-160 + v.k * 12, 0.85, 0); C.fov = 34; C.updateProjectionMatrix(); G.focus = { x: -160, z: 9 }; };
  window.SHOW = (kinds, mode, yaw) => { for (const m of ROW) S.remove(m); ROW = []; kinds.forEach((k, i) => { const m = mesh(still(k, { mode })); m.position.set(-160 + (i - (kinds.length - 1) / 2) * 1.45, 0, 7); m.rotation.y = yaw; S.add(m); ROW.push(m); }); }; });
const kinds = await p.evaluate(() => Object.keys(TT.kit.KINDS)); let n = 0;
for (const mode of ['idle', 'sit']) for (let g = 0; g < 2; g++) for (const yaw of mode === 'idle' ? [0.35, 2.7] : [0.7]) { const h = Math.ceil(kinds.length / 2); await p.evaluate(([k, m, y]) => SHOW(k, m === 'idle' ? undefined : m, y), [kinds.slice(g * h, g * h + h), mode, yaw]); await p.waitForTimeout(400); await p.screenshot({ path: `shots/lineup_${n++}.png` }); }
await b.close();
