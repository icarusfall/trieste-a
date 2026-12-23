// Gossip: what Neda does becomes a rumour; rumours travel from mouth to mouth along people's daily rounds,
// and every retelling can make them worse. Mistranslation, a newsboy's instincts and the wind all distort.
export const TOPICS = {
  errand: {
    name: 'The errand',
    en: ["is fetching the Irishman's typewriter from Zanetti's", 'is carrying some machine for the Irishman — what machine, who knows', 'is carrying an infernal machine for an Irish anarchist'],
    it: ['[la va a tor]{is going to fetch} [la machina da scriver]{the typewriter} [del irlandese]{of the Irishman} [dal Zanetti]{from Zanetti\'s}', '[la porta]{is carrying} [una machina]{a machine} [per l\'irlandese]{for the Irishman}. [Che machina]{what machine}? Mah{who knows}', '[la porta]{is carrying} [una machina infernale]{an infernal machine} [per un anarchico irlandese]{for an Irish anarchist}'],
    sl: ['[gre po]{is going for} [pisalni stroj]{the typewriter} [tistega Irca]{of that Irishman} [k Zanettiju]{to Zanetti\'s}', '[nosi]{is carrying} [neki stroj]{some machine} [za Irca]{for the Irishman}', '[nosi]{is carrying} [peklenski stroj]{an infernal machine} [za irskega anarhista]{for an Irish anarchist}'],
    de: ['holt{is fetching} [die Schreibmaschine]{the typewriter} [des Iren]{of the Irishman}', 'trägt{is carrying} [eine Maschine]{a machine} [für den Iren]{for the Irishman}', 'trägt{is carrying} [eine Höllenmaschine]{an infernal machine} [für einen irischen Anarchisten]{for an Irish anarchist}'],
  },
  hats: {
    name: 'The hats',
    en: ['catches hats in the wind and brings them back', 'catches hats and wants money for them', 'steals hats and sells them back to their owners'],
    it: ['[la ciapa]{catches} [i capei]{the hats} [nel vento]{in the wind} [e li porta indrio]{and brings them back}', '[la ciapa]{catches} [i capei]{the hats} [e la vol bori]{and wants money}', '[la roba]{steals} [i capei]{the hats} [e li vendi]{and sells them} [ai paroni]{to their owners}'],
    sl: ['lovi{catches} klobuke{hats} [v burji]{in the bora} [in jih vrača]{and returns them}', 'lovi{catches} klobuke{hats} [in hoče denar]{and wants money}', 'krade{steals} klobuke{hats} [in jih prodaja]{and sells them} lastnikom{to the owners}'],
    de: ['fängt{catches} Hüte{hats} [im Wind]{in the wind} [und bringt sie zurück]{and brings them back}', 'fängt{catches} Hüte{hats} [und verlangt Geld]{and demands money}', 'stiehlt{steals} Hüte{hats} [und verkauft sie]{and sells them} [den Besitzern]{to the owners}'],
  },
  curse: {
    name: 'The cursed machine',
    en: ["says the Irishman's typewriter brings bad luck", 'says the typewriter writes by itself at night', 'says the typewriter killed a man in Dublin'],
    it: ['[la disi]{says} [che la machina]{that the machine} [del irlandese]{of the Irishman} [porta sfiga]{brings bad luck}', '[la disi]{says} [che la machina]{that the machine} [scrivi da sola]{writes by itself} [de note]{at night}', '[la disi]{says} [che la machina]{that the machine} [ga copà]{has killed} [un omo]{a man} [a Dublino]{in Dublin}'],
    sl: ['pravi{says}, [da Irčev stroj]{that the Irishman\'s machine} [prinaša nesrečo]{brings bad luck}', 'pravi{says}, [da stroj]{that the machine} ponoči{at night} [piše sam]{writes by itself}', 'pravi{says}, [da je stroj]{that the machine} [ubil človeka]{killed a man} [v Dublinu]{in Dublin}'],
    de: ['sagt{says}, [die Maschine]{the machine} [bringe Unglück]{brings bad luck}', 'sagt{says}, [die Maschine]{the machine} [schreibe von selbst]{writes by itself}', 'sagt{says}, [die Maschine]{the machine} [habe einen Mann getötet]{has killed a man}'],
  },
  marija: {
    name: "Marija's condition",
    en: ['says Marija the bread-woman is expecting', 'says Marija is expecting by the docker', 'says Marija is expecting twins by a policeman'],
    it: ['[la disi]{says} [che la Maria del pan]{that Marija of the bread} speta{is expecting}', '[la disi]{says} [che la Maria]{that Marija} speta{is expecting} [dal facchin]{by the docker}', '[la disi]{says} [che la Maria]{that Marija} [speta do gemei]{is expecting twins} [da una guardia]{by a policeman}'],
    sl: ['pravi{says}, [da je Marija]{that Marija is} noseča{?with child}', 'pravi{says}, [da je Marija]{that Marija is} noseča{?with child} [z Jožetom]{by Jože}', 'pravi{says}, [da Marija]{that Marija} [pričakuje dvojčka]{is expecting twins} [s stražnikom]{by a policeman}'],
    de: ['sagt{says}, [die Brotfrau]{the bread-woman} [sei guter Hoffnung]{is with child}', 'sagt{says}, [die Brotfrau]{the bread-woman} [erwarte ein Kind]{expects a child} [vom Hafenarbeiter]{by the docker}', 'sagt{says}, [die Brotfrau]{the bread-woman} [erwarte Zwillinge]{expects twins} [von einem Wachmann]{by a policeman}'],
  },
  cheap: {
    name: 'The four crowns',
    en: ['offered four crowns for a forty-crown machine', 'haggles as if this were a bazaar', 'robbed Zanetti of thirty-six crowns'],
    it: ['[ga oferto]{offered} [quatro corone]{four crowns} [per una machina]{for a machine} [de quaranta]{worth forty}', '[la tira sul prezo]{haggles} [come al bazar]{as in the bazaar}', '[ga robà]{has robbed} [trentasie corone]{thirty-six crowns} [al Zanetti]{from Zanetti}'],
    sl: ['[je ponudila]{offered} [štiri krone]{four crowns} [za stroj]{for a machine} [vreden štirideset]{worth forty}', 'baranta{haggles} [kot na bazarju]{as in the bazaar}', '[je Zanettiju]{from Zanetti} ukradla{has stolen} [šestintrideset kron]{thirty-six crowns}'],
    de: ['bot{offered} [vier Kronen]{four crowns} [für eine Maschine]{for a machine}', 'feilscht{haggles} [wie im Basar]{as in the bazaar}', '[hat den Pfandleiher]{has robbed the pawnbroker} [um sechsunddreißig Kronen]{of thirty-six crowns} bestohlen{}'],
  },
  spy: {
    name: 'The papers',
    en: ['has no papers', 'is wanted by the police', 'is a Serbian spy'],
    it: ['[no la ga carte]{has no papers}', '[la xe ricercada]{is wanted} [dala polizia]{by the police}', '[la xe]{is} [una spia serba]{a Serbian spy}'],
    sl: ['[nima papirjev]{has no papers}', '[jo išče]{is looking for her} policija{the police}', 'je{is} [srbska vohunka]{a Serbian spy}'],
    de: ['[hat keinen Ausweis]{has no papers}', '[wird gesucht]{is wanted}', 'ist{is} [eine serbische Spionin]{a Serbian spy}'],
  },
  sewing: {
    name: 'The sewing machine',
    en: ['brought the Irishman a sewing machine', 'says the Irishman takes in sewing now', "says the Irishman has opened a tailor's shop: bring your trousers"],
    it: ['[ga portà]{brought} [al irlandese]{to the Irishman} [una machina da cuser]{a sewing machine}', '[disi che]{says that} [l\'irlandese]{the Irishman} [cusi per fora]{takes in sewing} adesso{now}', '[disi che]{says that} [l\'irlandese]{the Irishman} [ga verto]{has opened} [una sartoria]{a tailor\'s shop}. [Porta le braghe]{bring your trousers}'],
    sl: ['[je Ircu]{to the Irishman} prinesla{brought} [šivalni stroj]{a sewing machine}', '[pravi, da]{says that} Irec{the Irishman} [zdaj šiva]{now sews} [za denar]{for money}', '[pravi, da je]{says that} Irec{the Irishman} [odprl krojačnico]{has opened a tailor\'s shop}'],
    de: ['brachte{brought} [dem Iren]{the Irishman} [eine Nähmaschine]{a sewing machine}', 'sagt{says}, [der Ire]{the Irishman} [nähe jetzt]{now sews} [für Geld]{for money}', 'sagt{says}, [der Ire]{the Irishman} [habe eine Schneiderei]{has a tailor\'s shop}'],
  },
  ghost: {
    name: 'The arch',
    en: ['talks to herself under the arch', 'talks with the dead', 'is a witch'],
    it: ['[la parla]{talks} [da sola]{to herself} [soto l\'arco]{under the arch}', '[la parla]{talks} [coi morti]{with the dead}', '[la xe]{is} [una striga]{a witch}'],
    sl: ['govori{talks} [sama s sabo]{to herself} [pod lokom]{under the arch}', 'govori{talks} [z mrtvimi]{with the dead}', 'je{is} čarovnica{a witch}'],
    de: ['spricht{talks} [mit sich selbst]{to herself}', 'spricht{talks} [mit den Toten]{with the dead}', 'ist{is} [eine Hexe]{a witch}'],
  },
};
export const TELL = {
  it: '[I disi]{they say} [che la picia macedone]{that the Macedonian girl} %s.',
  sl: 'Pravijo{they say}, [da mala Makedonka]{that the little Macedonian girl} %s.',
  de: '[Man sagt]{they say}, [das mazedonische Mädel]{the Macedonian girl} %s.',
};
export const CONFRONT = {
  it: '[I disi]{they say} [che la picia macedone]{that the Macedonian girl} %s. [Che te saria ti]{which would be you}.',
  sl: 'Pravijo{they say}, [da mala Makedonka]{that the little Macedonian girl} %s. [To si ti]{that is you}.',
  de: '[Man sagt]{they say}, [das mazedonische Mädel]{the Macedonian girl} %s. [Das sind Sie]{that is you}!',
};
export const NPC_LANG = { joyce: 'it', svevo: 'it', zanetti: 'it', tonin: 'it', marija: 'sl', docker: 'sl', police: 'de', isabel: 'en' };
export const NAMES = { you: 'Neda', joyce: 'Professor Joyce', svevo: 'Signor Schmitz', zanetti: 'Zanetti', tonin: 'Tonin', marija: 'Marija', docker: 'Jože', police: 'Wachmann Pichler', isabel: 'Lady Burton' };
const EXAG = { joyce: 1, svevo: 0.3, zanetti: 0.2, tonin: 1, marija: 0.35, docker: 0, police: 0.25, isabel: 0 };
const ATT = { hats: [1, 0, -2], spy: [0, -1, -2], cheap: [0, -1, -1], ghost: [0, 0, -1], curse: [0, 0, 0], errand: [0, 0, 0], marija: [0, 0, 0], sewing: [0, 0, 0] };

export class Gossip {
  constructor(rng) { this.rng = rng; this.held = {}; this.chain = []; this.returned = {}; this.att = {}; this.cool = {}; this.log = []; for (const n in NPC_LANG) { this.held[n] = {}; this.att[n] = 0; } }
  stage(npc, topic) { return this.held[npc]?.[topic] || 0; }
  /** A named person learns a rumour at a given stage. from: 'you' or npc id. */
  seed(npc, topic, stage, from = 'you', t = 0, place = '') {
    if (!this.held[npc]) return false; const cur = this.held[npc][topic] || 0; if (stage <= cur) return false;
    this.held[npc][topic] = stage; this.chain.push({ topic, from, to: npc, stage, t, place });
    const d = ATT[topic]?.[stage - 1] || 0; if (d) this.att[npc] += d;
    if (topic === 'marija' && npc === 'marija') this.att.marija -= 2;
    return true;
  }
  /** Everyone named within earshot sees what Neda just did. people: [{id,x,z}] */
  witness(topic, stage, x, z, people, t, radius = 26) { let any = false; for (const p of people) if (Math.hypot(p.x - x, p.z - z) < radius) any = this.seed(p.id, topic, stage, 'you', t, 'saw it') || any; return any; }
  /** Two people meet and talk. Returns [{topic, from, to, stage, lang}] of what was said (for subtitles). */
  exchange(a, b, wind, t, place) {
    const said = [];
    for (const [x, y] of [[a, b], [b, a]]) {
      let best = null, bs = 0;
      for (const topic in this.held[x]) { const s = this.held[x][topic]; const s2 = this.distort(x, y, topic, s, wind); if (s2 > (this.held[y][topic] || 0) && s2 + (topic === 'errand' ? 0.5 : 0) > bs) { bs = s2 + (topic === 'errand' ? 0.5 : 0); best = { topic, s2 }; } }
      if (best && !(best.topic === 'marija' && y === 'marija' && this.rng() < 0.5)) { this.seed(y, best.topic, best.s2, x, t, place); said.push({ topic: best.topic, from: x, to: y, stage: best.s2, lang: NPC_LANG[x] === 'en' ? 'it' : NPC_LANG[x] }); }
    }
    return said;
  }
  distort(teller, listener, topic, stage, wind) {
    let add = 0; const lt = NPC_LANG[teller], ll = NPC_LANG[listener];
    if (teller === 'tonin') add = 1; // a newsboy never repeats a story the size he found it
    else if (lt !== ll) add = 1; // something is always lost in translation; in Trieste, usually the truth
    else if (wind > 0.6 && this.rng() < 0.6) add = 1; // half the words blew away
    else if (this.rng() < (EXAG[teller] || 0)) add = 1;
    return Math.min(3, stage + add);
  }
  /** The juiciest rumour this person has not yet thrown back at Neda. */
  pending(npc, min = 1) { let best = null; for (const topic in this.held[npc]) { const s = this.held[npc][topic]; if (s >= min && !(this.returned[topic + ':' + npc]) && (!best || s > best.stage)) best = { topic, stage: s }; } return best; }
  markReturned(npc, topic) { this.returned[topic + ':' + npc] = this.held[npc][topic]; this.returned[topic] = Math.max(this.returned[topic] || 0, this.held[npc][topic]); }
  line(topic, stage, lang, tpl = TELL) { const l = TOPICS[topic][lang] ? lang : 'it'; return { l, t: tpl[l].replace('%s', TOPICS[topic][l][stage - 1]) }; }
  /** How a rumour reached someone: list of hops from Neda's deed to them. */
  trace(npc, topic) { const hops = []; let cur = npc, guard = 0; while (cur && cur !== 'you' && guard++ < 9) { const h = [...this.chain].reverse().find((c) => c.to === cur && c.topic === topic && c.stage <= (hops[0]?.stage ?? 9)); if (!h) break; hops.unshift(h); cur = h.from; } return hops; }
  fear() { // how frightened the pawnbroker is of the machine on his shelf
    const z = this.held.zanetti; return (z.curse || 0) + (z.errand === 3 ? 1 : 0) + ((z.ghost || 0) >= 2 ? 1 : 0);
  }
  save() { return { held: this.held, chain: this.chain, returned: this.returned, att: this.att }; }
  load(s) { this.held = s.held; this.chain = s.chain; this.returned = s.returned; this.att = s.att; }
}
