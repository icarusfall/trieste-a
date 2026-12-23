// Fetch period reference images from Wikimedia Commons (study only; never shipped in /dist).
// Usage: node tools/fetch_refs.mjs
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('references');
const UA = 'ReferenceFetcher/1.0 (static study script)';
const QUERIES = [
  ['map', 'title:File:Map of Trieste (Baedeker, 1911).jpg', 1],
  ['svevo', 'title:File:Italo Svevo.jpg', 1],
  ['burton', 'title:File:Isabel Burton.png', 1],
  ['burton2', 'title:File:BURTON(1879) Isabel Burton.jpg', 1],
  ['arco', 'title:File:Arco Riccardo.jpg', 1],
  ['peasants', 'title:File:Peasants near Trieste Istria Austro-Hungary.jpg', 1],
  ['photochrom', 'Trieste photochrom', 4],
  ['bora', 'Trieste bora', 4],
  ['dudovich', 'Dudovich', 4],
  ['metlicovitz', 'Metlicovitz', 4],
  ['jung', 'Moriz Jung', 4],
  ['moser', 'Koloman Moser Plakat', 2],
  ['simpl', 'Simplicissimus 1912', 3],
  ['joyce', 'James Joyce 1915', 2],
  ['police', 'Sicherheitswache', 3],
  ['canal', 'Trieste Canal Grande 1900', 2],
  ['antonio', "Trieste Sant'Antonio Nuovo", 2],
  ['governo', 'Trieste Palazzo del Governo', 2],
  ['borsa', 'Trieste Palazzo della Borsa', 2],
  ['municipio', 'Trieste Municipio', 2],
  ['servola', 'Servola costume', 2],
  ['remington', 'Remington Standard typewriter', 2],
  ['piazza', 'Trieste Piazza Grande', 3],
  ['hat1912', 'hat fashion 1912', 2],
  ['secession', 'Secession Plakat 1902', 2],
];

async function api(params) {
  const u = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ format: 'json', origin: '*', ...params });
  for (let k = 0; k < 6; k++) {
    const r = await fetch(u, { headers: { 'User-Agent': UA } });
    if (r.ok) { const j = await r.json(); if (!j.error) return j; console.log('busy', j.error.code); }
    else if (r.status !== 429) throw new Error(r.status + ' ' + u);
    await new Promise((res) => setTimeout(res, 25000 * (k + 1)));
  }
  throw new Error('429 ' + u);
}
const strip = (s) => (s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const metaPath = path.join(OUT, 'meta.json');
const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [key, q, n] of QUERIES) {
  if (meta.some((m) => m.file.startsWith(key + '_'))) continue;
  try {
    await sleep(6000);
    const j = await api(q.startsWith('title:') ? { action: 'query', titles: q.slice(6), prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: '1280' } : {
      action: 'query', generator: 'search', gsrnamespace: '6', gsrsearch: q + ' filetype:bitmap', gsrlimit: String(n + 2),
      prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: '1280',
    });
    const pages = Object.values(j.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0)).slice(0, n);
    let i = 0;
    for (const p of pages) {
      const ii = p.imageinfo?.[0];
      if (!ii) continue;
      const ext = (ii.thumburl || ii.url).split('.').pop().split('?')[0].toLowerCase().replace('jpeg', 'jpg');
      const name = `${key}_${++i}.${['jpg', 'png', 'gif'].includes(ext) ? ext : 'jpg'}`;
      await sleep(5000);
      const r = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': UA } });
      if (!r.ok) { console.log('fail', name, r.status); continue; }
      fs.writeFileSync(path.join(OUT, name), Buffer.from(await r.arrayBuffer()));
      const em = ii.extmetadata || {};
      meta.push({
        file: name, query: q, title: p.title, page: ii.descriptionurl,
        date: strip(em.DateTimeOriginal?.value) || strip(em.DateTime?.value),
        artist: strip(em.Artist?.value), licence: strip(em.LicenseShortName?.value),
        credit: strip(em.Credit?.value).slice(0, 160), desc: strip(em.ImageDescription?.value).slice(0, 220),
      });
      console.log('ok', name, p.title);
      fs.writeFileSync(metaPath, JSON.stringify(meta, null, 1));
    }
  } catch (e) { console.log('ERR', key, e.message); }
}
fs.writeFileSync(metaPath, JSON.stringify(meta, null, 1));
console.log('done', meta.length);
