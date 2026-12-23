// Bundle src/ into dist/ and copy static assets. Usage: node tools/build.mjs [--dev]
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const dev = process.argv.includes('--dev');
fs.mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', outfile: 'dist/game.js', minify: !dev, sourcemap: dev ? 'inline' : false, target: 'es2022', logLevel: 'info' });
const copy = (src, dst) => { fs.mkdirSync(dst, { recursive: true }); for (const f of fs.readdirSync(src, { withFileTypes: true })) { const s = path.join(src, f.name), d = path.join(dst, f.name); if (f.isDirectory()) copy(s, d); else fs.copyFileSync(s, d); } };
copy('static', 'dist');
let total = 0; const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else total += fs.statSync(p).size; } }; walk('dist');
console.log('dist size', (total / 1048576).toFixed(2), 'MB');
