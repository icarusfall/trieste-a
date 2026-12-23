// Exploratory: print Commons search hits for a list of queries (titles only).
const UA = 'ReferenceFetcher/1.0 (static study script)';
const qs = process.argv.slice(2);
for (const q of qs) {
  const u = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ format: 'json', action: 'query', list: 'search', srnamespace: '6', srsearch: q, srlimit: '8' });
  const r = await fetch(u, { headers: { 'User-Agent': UA } });
  if (!r.ok) { console.log('ERR', r.status, q); await new Promise((r) => setTimeout(r, 15000)); continue; }
  const j = await r.json();
  console.log('## ' + q); if (!j.query) { console.log('   (no query)', JSON.stringify(j).slice(0,200)); await new Promise((r) => setTimeout(r, 8000)); continue; } for (const s of j.query.search) console.log('   ' + s.title);
  await new Promise((r) => setTimeout(r, 2500));
}
