// Static check of the vocabulary: every wrong guess, headline word and word-gated choice must refer to something people really say.
import { readFileSync } from 'node:fs';
const src = ['story', 'gossip', 'game', 'npc', 'life'].map((f) => readFileSync(new URL(`../src/${f}.js`, import.meta.url), 'utf8')).join('\n').replace(/\\'/g, "'").toLowerCase();
const lang = readFileSync(new URL('../src/language.js', import.meta.url), 'utf8');
const keys = [...lang.slice(lang.indexOf('GUESS ='), lang.indexOf('HEADLINES3')).matchAll(/'((?:it|de|sl|en):[^']+)':/g)].map((m) => m[1]);
const heads = [...lang.slice(lang.indexOf('HEADLINES3 ='), lang.indexOf('const fam')).matchAll(/'((?:it|de|sl|en):[^']+)'/g)].map((m) => m[1]);
const gloss = lang.slice(lang.indexOf('LEARN_GLOSS ='));
const gates = [...src.matchAll(/(?:guess|word): '([^']+)'/g)].map((m) => m[1]);
const spoken = (k) => { const o = k.slice(3); return src.includes(`[${o}]{`) || new RegExp(`(^|[^\\p{L}])${o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[.,!?;:…]*\\{`, 'u').test(src); };
const bad = [...keys.filter((k) => !spoken(k)).map((k) => 'guess never spoken: ' + k), ...gates.filter((k) => !keys.includes(k) && !spoken(k)).map((k) => 'choice waits on an unspoken word: ' + k), ...heads.filter((k) => !gloss.includes(`'${k}'`)).map((k) => 'headline word has no gloss: ' + k)];
console.log(`${keys.length} guesses, ${heads.length} headline words, ${gates.length} gated choices`); if (bad.length) { console.log(bad.join('\n')); process.exit(1); } console.log('words OK');
