// The streets are fuller than they were: check that nobody has been walled in. Every place a character has to
// reach must be reachable on foot from the café door. Also prints boot time and scene size.
// Usage: node tests/city.mjs     (needs: node tools/serve.mjs 8123)
import { chromium } from 'playwright';
const b = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let bad = 0; p.on('console', (m) => { if (m.type() === 'error') { bad++; console.log('[error]', m.text().slice(0, 400)); } }); p.on('pageerror', (e) => { bad++; console.log('[pageerror]', e.stack.slice(0, 700)); });
const t = Date.now(); await p.goto('http://localhost:8123/'); await p.waitForFunction(() => window.TT?.ready, null, { timeout: 30000 }).catch(() => {}); console.log('ready in', Date.now() - t, 'ms');
if (bad) { await b.close(); process.exit(1); }
const r = await p.evaluate(() => {
  const G = TT.G, c = G.city, out = []; const pts = []; for (const n of G.people.list) if (n.route && !n.ghost) for (const s of n.route) pts.push([n.id, s[0], s[1]]); for (const s of c.signs) pts.push(['sign ' + s.id, s.x, s.z]);
  for (const [id, x, z] of pts) { const q = c.path(128, -97, x, z), e = q[q.length - 1], prev = q[q.length - 2]; const cell = c.freeCell(...c.cell(x, z)), off = Math.hypot(-204 + (cell[0] + 0.5) * 2 - x, -172 + (cell[1] + 0.5) * 2 - z); if ((q.length === 1 && Math.hypot(x - 128, z + 97) > 12) || off > 3.2 || !e) out.push(`${id} ${x},${z} waypoints ${q.length} off ${off.toFixed(1)}${prev ? '' : ''}`); }
  const i = G.R.r.info; return { checked: pts.length, out, programs: i.programs.length, geos: i.memory.geometries, tex: i.memory.textures, colliders: c.colliders.length, acts: G.life.acts.length };
});
console.log(JSON.stringify(r, null, 1)); await b.close(); process.exit(r.out.length || bad ? 1 : 0);
