// The script. Lines are in the language their speaker would use, glossed word by word (see language.js).
// th: Neda's thoughts — [confused variant, clear variant] picks by how much of the last line she followed.
// n: narration. ch: choices. do: effects. if/go: flow.
import { TOPICS, CONFRONT, NAMES } from './gossip.js';
import { POI } from './city.js';

const J = 'joyce', S = 'svevo', Z = 'zanetti', P = 'police', D = 'docker', M = 'marija', T = 'tonin', I = 'isabel';
const L = (s, l, t) => ({ s, l, t });
const f = (G) => G.S.flags;
const teach = (...ks) => (G) => { ks.forEach((k) => G.lex.learn(k)); G.flushWords(); };

export const NODES = {
  // ------------------------------------------------------------------ Joyce
  joyce_intro: [
    { n: 'Trieste, February 1912. The bora has been blowing for three days. The Caffè San Marco will open in 1914. Professor Joyce has been a regular since Tuesday.' },
    L(J, 'it', 'Neda! [La mia]{+my} allieva{pupil} migliore{best}. [L\'unica]{the only one} [che paga]{who pays}.'),
    { th: 'I pay for my English lessons in errands. He pays for my errands in English lessons. Nobody remembers who is ahead.' },
    L(J, 'it', 'Ho{+I have} [un problema]{+a problem}. [La mia]{+my} macchina{machine} [da scrivere]{for writing}… [è sparita]{has vanished}.'),
    L(J, 'en', 'Repeat{+repeat} [after me]{+after me}: «type-writer».'),
    { ch: [
      { t: '“Tajp… rajter.”', steps: [L(J, 'en', 'Perfect{+perfect}. [You speak]{+you speak} English{+English} [like a Dubliner]{like a Dubliner}. [A drunk one]{a drunk one}.'), { do: (G) => G.lex.learn('en:typewriter') }] },
      { t: 'Where is it, Professor?', say: 'Dove è?', steps: [] },
    ] },
    L(J, 'it', '[L\'ho]{I have} impegnata{pawned}. Ieri{yesterday}. Forse{perhaps}. [Con dentro]{with inside it} [il mio]{+my} capitolo{chapter}!'),
    { th: ['“Impegnata.” Engaged? His typewriter is engaged to be married?', 'Pawned. Again. With the chapter still in the roller.'] },
    { ch: [
      { t: '“Congratulations! Who is the lucky machine?”', guess: 'it:impegnata', say: 'Auguri! Bella sposa?', steps: [L(J, 'it', 'Sposa{bride}?! No{+no}: impegnata{pawned}! [Al Monte]{at the pawnshop}! [Per soldi]{for money}!'), { do: teach('it:impegnata') }, { n: 'He writes “the betrothed machine” on his cuff. The cuff is already full.' }] },
      { t: 'Pawned where?', say: 'Dove?', word: 'it:impegnata' }, { t: 'Where?', say: 'Dove?', if: (G) => !G.lex.knows('it:impegnata') }, { t: 'Say nothing. Look at him the way my mother would.' },
    ] },
    L(J, 'it', '[Non ricordo]{I do not remember}. [C\'era]{there was} vento{+wind}. [C\'era]{there was} vino{wine}.'),
    L(J, 'en', 'Listen{+listen}. [I will tell you]{I will tell you} exactly{exactly} [what happened]{what happened}. Exactly{exactly}.'),
    { th: 'When Professor Joyce says “exactly”, people fetch a chair. There are no chairs to spare. The café is not finished.' },
    { do: (G) => G.startPage() },
  ],
  joyce_after: [
    L(J, 'it', 'Ecco{there}. Chiaro{clear}, no{+no}?'),
    { th: 'A pawnshop in the Old Town, under three brass balls, by an arch. The ticket in the band of his straw hat. The hat blown off on the Red Bridge and caught by “a mountain in a cap”.' },
    L(J, 'it', 'Portami{bring me} [la macchina]{the machine} qui{+here}, [al Caffè]{to the café}. [Ti pago]{I pay you} [una lezione]{+a lesson}.'),
    { ch: [
      { t: 'And money for the pawnbroker?', say: 'E soldi?', steps: [L(J, 'it', 'Soldi{+money}? Sono{I am} [un artista]{an artist}.'), { n: 'He turns out his pockets: three crowns and a button. He keeps the button.' }, { do: (G) => G.pay(3) }] },
      { t: 'One lesson. And the word for “thank you”.', steps: [L(J, 'en', '[Thank you]{+thank you}.'), { n: 'He says it very fast, as if it cost money. Then he finds three crowns in his waistcoat and looks surprised.' }, { do: (G) => G.pay(3) }] },
    ] },
    { do: (G) => { G.npc(T).state = 'frozen'; G.npc(T).place(125.5, -106.5, 0.6); } },
    L(T, 'tr', 'Cossa{what}? [Che machina]{what machine}? Dove{+where}?'),
    L(J, 'it', '[La mi fa]{she is doing me} [un servizio]{an errand}! [Dal Zanetti]{at Zanetti\'s}! [La mia macchina]{my machine}!'),
    { th: 'Now the newsboy knows. By noon the Emperor will know, and he will have it wrong.' },
    { do: (G) => { G.gossip.seed('tonin', 'errand', 1, 'joyce', G.S.t, 'Caffè San Marco'); G.gossip.seed('joyce', 'errand', 1, 'you', G.S.t, ''); G.npc(T).state = 'wait'; G.npc(T).wait = 0.5; f(G).briefed = true; G.setAct(2); G.autosave(); G.toast('Hold <b>' + G.keyLabel('brace') + '</b> to brace when the bora gusts. <b>' + G.keyLabel('journal') + '</b> opens your notebook.', 9); } },
  ],
  joyce_idle: [
    { if: (G) => f(G).book === 1, go: 'joyce_book' },
    L(J, 'it', '[Ancora niente]{still nothing}? Compongo{I am composing} [a memoria]{from memory}. [C\'è corrente]{there is a draught}, [là dentro]{in there}.'),
    { th: ['Something about his memory. And a draught.', 'He is composing in his head. He says it is draughty in there.'] },
    { ch: [
      { t: 'Ask to hear the small drum he is playing.', guess: 'it:compongo', say: 'Il tamburo? Per favore.', steps: [{ n: 'Professor Joyce considers this. Then he drums on the marble with two teaspoons, rather well. The plasterers join in on a bucket.' }, L(J, 'it', 'Tamburo{drum}! Compongo{I am composing}, Neda. Scrivo{I write}! [Ma questo]{but this} [lo tengo]{I am keeping}.'), { do: teach('it:compongo') }] },
      { t: 'Ask for an English lesson while I am here.', if: (G) => (f(G).lessons || 0) < 3, go: 'joyce_lesson' },
      { t: 'Go.' },
    ] },
  ],
  joyce_lesson: [
    { do: (G) => { f(G).lessons = (f(G).lessons || 0) + 1; } },
    { if: (G) => f(G).lessons === 1, steps: [L(J, 'en', 'Lesson{+lesson} one{+one}. «[I burned]{I burned}». «[A manuscript]{a manuscript}». «[To haunt]{to haunt}». Useful{useful} [in this town]{in this town}.'), { do: (G) => ['en:i burned', 'en:a manuscript', 'en:to haunt', 'en:haunt', 'en:his manuscripts', 'en:to burn'].forEach((k) => G.lex.learn(k, true)) }, { n: 'He chooses the words the way other teachers choose “the cat is on the table”.' }] },
    { if: (G) => f(G).lessons === 2, steps: [L(J, 'en', 'Lesson{+lesson} two{two}. «[Something]{something}». «[Bring me]{bring me}». «[Child]{child}». «[Dead]{dead}». [Very common]{very common} [English words]{English words}.'), { do: (G) => ['en:something', 'en:bring me', 'en:child', 'en:dead', 'en:would you', 'en:pay'].forEach((k) => G.lex.learn(k, true)) }] },
    { if: (G) => f(G).lessons === 3, steps: [L(J, 'en', 'Lesson{+lesson} three{three}: «[I owe you]{I owe you}». [I say it]{I say it}, [you write it down]{you write it down}.'), { th: 'I have run out of places to write it down.' }] },
  ],
  joyce_book: [
    { n: 'I put Signor Schmitz\'s novel on the marble. He looks at it the way other men look at a bill.' },
    L(J, 'it', '«Senilità»! [L\'ho letto]{I have read it} [due volte]{two times}. [Senti]{listen}:'),
    { n: 'He recites the last page from memory, in Italian, with a Dublin accent. The plasterers stop work to listen. One of them cries.' },
    L(J, 'en', '[Tell him]{+tell him}: [he is]{+he is} [a great writer]{a great writer}. Neglected{neglected}. [Like me]{like me}.'),
    { th: ['“Great” I know. “Writer” I can guess. “Neglected” must be good too.', 'A great writer, neglected, like himself. I will leave out the last part.'] },
    { do: (G) => { f(G).book = 2; G.dropItem('book'); G.gossip.seed('joyce', 'errand', 1); } },
  ],
  joyce_sewing: [
    { n: 'I set it on the marble table. The whole table rings.' },
    L(J, 'it', '…[Questa]{this} è{+is} [una Singer]{a Singer}.'),
    L(J, 'it', '[Ho chiesto]{I asked for} [una macchina]{a machine} [da scrivere]{for writing}. [Questa]{this} cuce{sews}. [Io non cucio]{I do not sew}. [Nemmeno]{not even} [i miei bottoni]{my own buttons}.'),
    { th: 'Scrivere. Cucire. Scriver. Cuser. One of them writes. I have carried the other one across Trieste in a gale.' },
    L(J, 'en', '[Leave it]{leave it}. Nora{Nora} [will be]{will be} pleased{pleased}. [Now]{+now} — [the other one]{the other one}.'),
    { do: (G) => { f(G).sewingDelivered = true; G.clearCarry(); G.placeProp('sewing', 129.2, -110.2); G.gossip.seed('joyce', 'sewing', 1, 'you', G.S.t, 'Caffè San Marco'); G.gossip.witness('sewing', 1, G.player.x, G.player.z, G.people.witnesses(), G.S.t, 30); G.lex.learn('it:scrivere'); G.lex.learn('it:cucire'); G.autosave(); } },
  ],
  // ------------------------------------------------------------------ Jože the docker
  docker_first: [
    { th: 'A mountain in a cap. And on top of the cap, a gentleman\'s straw hat, two sizes too small.' },
    L(D, 'sl', '[Kaj gledaš]{what are you looking at}, mala{little one}?'),
    { ch: [
      { t: 'That hat belongs to Professor Joyce.', say: 'Šapkata e na profesorot.', steps: [L(D, 'sl', 'Klobuk{hat}? Veter{the wind} [mi ga je dal]{gave it to me}. [Kar veter da]{what the wind gives}, [veter vzame]{the wind takes}. [Jaz ne dam]{I do not give}.')] },
      { t: 'It suits you.', say: 'Ti stoi.', steps: [L(D, 'sl', '[A ne]{doesn\'t it}? Gospod{a gentleman} sem{I am} zdaj{now}.'), { do: (G) => { G.gossip.att.docker += 1; } }] },
    ] },
    L(D, 'sl', 'Ampak{but}… [eno uslugo]{one favour} [mi narediš]{you do for me}, [in listek]{and the slip of paper} [v klobuku]{in the hat} [je tvoj]{is yours}.'),
    L(D, 'sl', 'Vidiš{you see} krušarico{?the bread-woman}? Marijo{Marija}? [Že eno leto]{for one summer now|for a year now} [ji hočem]{I have wanted} [nekaj reči]{to say something to her}.'),
    { ch: [
      { t: 'Look about for a pear tree.', guess: 'sl:krušarico', steps: [{ n: 'There is no pear tree on the quay. Jože looks where I am looking. We both look for some time.' }, L(D, 'sl', '[Ne hruška]{not a pear}! Krušarica{the bread-woman}. Kruh{bread}. [Na glavi]{on her head}!'), { do: teach('sl:krušarico') }, { th: 'Hruška, pear. Kruh, bread. So: a woman with bread on her head, not a tree with a woman in it.' }] },
      { t: 'Nod.' },
    ] },
    L(D, 'sl', '[Povej ji]{tell her}: «[Jože čaka]{Jože waits} [pri Rdečem mostu]{at the Red Bridge} [ob šestih]{at six}.» [Nič več]{nothing more}!'),
    { th: 'Twenty stone of docker, afraid of a woman with a basket of bread on her head.' },
    { do: (G) => { f(G).dockerMet = true; f(G).msg = 'carry'; } },
    { go: 'docker_hub' },
  ],
  docker_hub: [
    { if: (G) => f(G).msg === 'done' && !f(G).ticket, go: 'docker_reward' },
    { if: (G) => G.gossip.stage('docker', 'marija') >= 1 && !f(G).dockerBaby, go: 'docker_baby' },
    { ch: [
      { t: 'I will tell her.', if: (G) => f(G).msg === 'carry', steps: [L(D, 'sl', '[Samo to]{only that}. [Nič o ljubezni]{nothing about love}. [Nič]{nothing}!'), { n: 'He goes the colour of the Ponte Rosso.' }] },
      { t: 'Is there paid work?', if: (G) => !f(G).crate, steps: [L(D, 'sl', '[Nesi]{carry} [ta zaboj]{this crate} [čez most]{across the bridge}, [do stojnic]{to the stalls}. [Pet kron]{five crowns}. [Pazi na veter]{mind the wind}: pomaranče{?oranges} [ne plavajo]{do not swim}.'), { do: (G) => { f(G).crate = 1; G.spawnCrate(); } }] },
      { t: '(Tell him Marija is expecting.)', if: (G) => f(G).trudna === 1 && !G.lex.isFixed('sl:sem tako trudna'), go: 'docker_baby_told' },
      { t: 'Go.' },
    ] },
  ],
  docker_reward: [
    { if: (G) => f(G).msgSaid === 'truth', steps: [L(D, 'sl', '[Kaj je rekla]{what did she say}? [Naj si umijem vrat]{that I should wash my neck}? …[To je skoraj]{that is almost} «da»{yes}!')] },
    { if: (G) => f(G).msgSaid === 'love', steps: [L(D, 'sl', '[KAJ si ji rekla]{WHAT did you tell her}?! …[In ona]{and she}? [Ni zbežala]{she did not run away}? [Res ne]{truly not}?'), { n: 'He sits down on a bollard. The bollard holds, but only just.' }] },
    { if: (G) => f(G).msgSaid === 'lie', steps: [L(D, 'sl', '[Vrgla je kruh vate]{she threw bread at you}? [Zakaj]{why}? [Kaj si ji rekla]{what did you tell her}?'), { th: 'I tell him the wind was very loud. This is true. It is not the answer to his question.' }] },
    L(D, 'sl', '[Beseda je beseda]{a word is a word}. [Listek je tvoj]{the slip is yours}. Klobuk{the hat} ostane{stays}. [Dobro mi stoji]{it suits me}.'),
    { n: 'He lifts the little straw hat, takes a pawn ticket from the ribbon — N° 1904 — and puts the hat back on top of his cap.' },
    { do: (G) => { f(G).ticket = true; G.addItem('ticket'); G.autosave(); } },
  ],
  docker_baby_told: [
    { do: (G) => { f(G).trudna = 2; G.gossip.seed('docker', 'marija', 1, 'you', G.S.t, 'the canal'); f(G).dockerBaby = true; } },
    L(D, 'sl', '…[Marija]? Noseča{?with child}?'),
    { n: 'He looks at the sky. He looks at the canal. He takes off both hats.' },
    L(D, 'sl', '[Potem jo moram poročiti]{then I must marry her}. [Še govoril nisem z njo]{I have not even spoken to her}, [ampak red je red]{but order is order}.'),
    { th: 'I have the feeling I have just carried something heavier than a typewriter.' },
  ],
  docker_baby: [
    { do: (G) => { f(G).dockerBaby = true; G.gossip.markReturned('docker', 'marija'); } },
    L(D, 'sl', '[Slišal sem]{I have heard} — [od tebe se je začelo]{it started with you} — [da je Marija]{that Marija is} noseča{?with child}.'),
    L(D, 'sl', '[Potem jo moram poročiti]{then I must marry her}. [Še govoril nisem z njo]{I have not even spoken to her}, [ampak red je red]{but order is order}.'),
    { th: 'It has come all the way round the harbour and back to me, and it has grown a wedding.' },
  ],
  // ------------------------------------------------------------------ Marija
  marija_first: [
    L(M, 'sl', 'Kruh{bread}! [Svež kruh]{fresh bread}! …[Oh, mala]{oh, little one}. [Od kod si]{where are you from}?'),
    { ch: [
      { t: 'From Macedonia. From Bitola.', say: 'Od Makedonija. Od Bitola.', steps: [L(M, 'sl', 'Daleč{far}. Ubožica{poor thing}. Na{here}, vzemi{take it}.'), { n: 'A roll, still warm. It is the first thing in Trieste that nobody has asked me to pay for.' }, { do: (G) => { G.addItem('bread'); G.gossip.att.marija += 1; } }] },
      { t: 'From far away. Is the wind always like this?', say: 'Od daleku. Sekogaš li duva vaka?', steps: [L(M, 'sl', '[To]{this}? [To je sapica]{this is a breeze}. [Burja je]{it is the bora} [šele ko]{only when} [krave letijo]{the cows fly}.')] },
    ] },
    L(M, 'sl', '[Sem tako trudna]{I am so pregnant|I am so tired}. [Od treh zjutraj]{since three in the morning} [na nogah]{on my feet}.'),
    { if: (G) => !G.lex.isFixed('sl:sem tako trudna'), steps: [{ th: 'Pregnant! And on her feet since three in the morning, with that basket. Poor woman.' }, { do: (G) => { f(G).trudna = 1; } }] },
    { do: (G) => { f(G).marijaMet = true; } },
    { go: 'marija_hub' },
  ],
  marija_hub: [
    { if: (G) => G.gossip.stage('marija', 'marija') >= 1 && !f(G).marijaAngry, go: 'marija_angry' },
    { ch: [
      { t: 'Give her Jože\'s message, as he said it.', if: (G) => f(G).msg === 'carry', say: 'Jože čeka kaj Crveniot most vo šest.', steps: [{ do: (G) => { f(G).msg = 'done'; f(G).msgSaid = 'truth'; G.gossip.att.marija += 1; } }, L(M, 'sl', '[Ob šestih]{at six}? [Jože]? [Tisti hrib]{that hill}? …[Povej mu]{tell him}: [naj si umije vrat]{he should wash his neck}.'), { th: 'She is smiling at the bread. The bread has done nothing.' }] },
      { t: 'Improve the message: “Jože says he loves you.”', if: (G) => f(G).msg === 'carry', say: 'Jože veli deka te ljubi.', steps: [{ do: (G) => { f(G).msg = 'done'; f(G).msgSaid = 'love'; } }, L(M, 'sl', 'Ljubi{loves}?! Mene{me}? [Še besede]{not even a word} [mi ni rekel]{has he said to me} [celo leto]{all summer|all year}!'), { n: 'The basket on her head, which has not moved in eleven years, moves.' }] },
      { t: 'Spoil the message: “Jože says your bread is hard.”', if: (G) => f(G).msg === 'carry', say: 'Jože veli lebot ti e tvrd.', steps: [{ do: (G) => { f(G).msg = 'done'; f(G).msgSaid = 'lie'; G.gossip.att.marija -= 2; G.throwRoll(); } }, L(M, 'sl', 'Trd{hard}?! [MOJ kruh]{MY bread}?!'), { n: 'She demonstrates how hard. It bounces off my forehead and the wind takes it toward Istria.' }] },
      { t: 'When is the baby due?', if: (G) => f(G).trudna >= 1 && !G.lex.isFixed('sl:sem tako trudna'), say: 'Koga ќe se rodi bebeto?', go: 'marija_trudna' },
      { t: 'Tell her the Irishman\'s typewriter is cursed. (A lie.)', if: (G) => f(G).zMet && !G.gossip.stage('marija', 'curse'), say: 'Mašinata na Irecot e prokleta.', steps: [{ do: (G) => { G.gossip.seed('marija', 'curse', 1, 'you', G.S.t, G.placeName(G.player.x, G.player.z)); f(G).lied = true; } }, L(M, 'sl', 'Prekleta{cursed}? [Jezus, Marija]{Jesus and Mary}. [Nikomur ne povem]{I shall tell nobody}.'), { th: 'In my village, too, “I shall tell nobody” was how it started.' }] },
      { t: 'What are people saying about me?', go: 'ask_gossip' },
      { t: 'Go.' },
    ] },
  ],
  marija_trudna: [
    L(M, 'sl', '[Kakšen otrok]{what baby}?! TRUDNA{tired}! Utrujena{?worn out}! [Ne noseča]{?not expecting}!'),
    { do: (G) => { G.lex.fix('sl:sem tako trudna'); G.lex.learn('sl:noseča'); f(G).trudna = 3; } },
    { th: 'In Slovene “trudna” is tired. At home it is with child. Between Bitola and Trieste a woman can get pregnant by crossing a border.' },
    { if: (G) => G.gossip.chain.some((c) => c.topic === 'marija'), steps: [L(M, 'sl', '[Komu si še povedala]{who else have you told}?!'), { th: 'I count on my fingers. I need the other hand.' }, { do: (G) => { G.gossip.att.marija -= 1; } }] },
    { if: (G) => !G.gossip.chain.some((c) => c.topic === 'marija'), steps: [L(M, 'sl', '[Ha! Otrok]{ha! a baby}. [Od koga]{by whom}? [Od kruha]{by the bread}?'), { do: (G) => { G.gossip.att.marija += 1; } }] },
  ],
  marija_angry: [
    { do: (G) => { f(G).marijaAngry = true; G.gossip.markReturned('marija', 'marija'); } },
    L(M, 'sl', 'TI{you}! [Pol Trsta mi čestita]{half of Trieste is congratulating me}! [Za otroka]{on the baby}! [Kakšnega otroka]{what baby}?!'),
    { if: (G) => !G.lex.isFixed('sl:sem tako trudna'), steps: [L(M, 'sl', '[Rekla sem]{I said} TRUDNA{tired}! Utrujena{?worn out}! [Ne noseča]{?not expecting}!'), { do: (G) => { G.lex.fix('sl:sem tako trudna'); G.lex.learn('sl:noseča'); f(G).trudna = 3; } }, { th: '“Trudna”: tired. At home it means with child. I have made a baby out of a border.' }] },
    { if: (G) => G.gossip.stage('marija', 'marija') >= 3, steps: [L(M, 'sl', '[Dvojčka]{twins}! [S stražnikom]{by a policeman}! [Stražnika še pogledala nisem]{I have never so much as looked at a policeman}!')] },
  ],
  // ------------------------------------------------------------------ Svevo
  svevo_first: [
    { th: 'Signor Schmitz. He sells paint for the bottoms of ships and writes novels nobody buys. He takes English from Professor Joyce; they pay each other in compliments.' },
    L(S, 'it', 'Questa{this} è{+is} [l\'ultima]{the last} sigaretta{cigarette}. [L\'ultima]{the last}. [Lo giuro]{I swear it}.'),
    { n: 'He lights another from the end of it.' },
    { do: (G) => { f(G).svevoMet = true; } },
    { go: 'svevo_hub' },
  ],
  svevo_hub: [
    { if: (G) => f(G).book === 2, go: 'svevo_report' },
    { ch: [
      { t: 'Ask him how one writes a cabbage.', guess: 'it:un capolavoro', say: 'Come si scrive… un cavolo?', steps: [L(S, 'it', '[Un cavolo]{a cabbage}? Capolavoro{a masterpiece}! …[Ma sì]{but yes}. [Ho scritto]{I have written} [un cavolo]{a cabbage}. [Lo dicono tutti]{everybody says so}.'), { do: (G) => { teach('it:un capolavoro')(G); G.gossip.att.svevo += 1; } }, { n: 'He laughs until he has to light the last cigarette again.' }] },
      { t: 'Professor Joyce\'s typewriter is in pawn.', if: (G) => !f(G).book, say: 'La macchina del professore… Zanetti.', go: 'svevo_book' },
      { t: 'Take the cigarette out of his hand. He did say it was the last.', if: (G) => (f(G).cigs || 0) < 3, go: 'svevo_cig' },
      { t: 'Ask him for a German word or three.', if: (G) => (f(G).german || 0) < 2, say: 'Tedesco? Per favore.', go: 'svevo_german' },
      { t: 'What are people saying about me?', go: 'ask_gossip' },
      { t: 'Go.' },
    ] },
  ],
  svevo_book: [
    L(S, 'it', '[Di nuovo]{again}? [Quell\'uomo]{that man} impegnerebbe{would pawn} [sua nonna]{his grandmother}. [E poi]{and then} [scriverebbe]{would write} [un capolavoro]{a masterpiece} [su di lei]{about her}.'),
    L(S, 'it', 'Quanto{+how much} vuole{wants} [il Zanetti]{Zanetti}? Quaranta{forty}? [Ti do]{I give you} venti{twenty} corone{crowns}, se{if}…'),
    L(S, 'it', '…[se porti]{if you carry} [questo libro]{this book} [a Joyce]{to Joyce}. [Il mio romanzo]{my novel}. [Nessuno]{nobody} [l\'ha letto]{has read it}. Nemmeno{not even} [mia moglie]{my wife}. [E lei]{and she} [lo ha pagato]{paid for it}.'),
    { th: ['Twenty of something, if I carry a book to somebody. Twenty what? Let it be crowns.', 'Twenty crowns to carry his novel to Joyce. Nobody has read it. Not even his wife, and she paid for the printing.'] },
    { do: (G) => { f(G).book = 1; G.addItem('book'); } },
  ],
  svevo_cig: [
    { do: (G) => { f(G).cigs = (f(G).cigs || 0) + 1; G.pay(1); } },
    { if: (G) => f(G).cigs === 1, steps: [L(S, 'it', 'Brava{+good girl}! [Portala via]{take it away}! Ecco{here}, [una corona]{one crown}. [Sono libero]{I am free}!'), { n: 'He lights another. “Questa è l\'ultima.”' }] },
    { if: (G) => f(G).cigs === 2, steps: [L(S, 'it', '[Di nuovo]{again} brava{+good girl}. [Un\'altra corona]{another crown}. [Adesso]{now} [smetto davvero]{I truly stop}.'), { n: 'He writes the date and the hour in a little book, under forty other dates and hours. He lights another.' }] },
    { if: (G) => f(G).cigs === 3, steps: [L(S, 'it', 'Basta{enough}. [Mi costi]{you cost me} più{more} [delle sigarette]{than the cigarettes}.'), { th: 'Three crowns for three last cigarettes. In Trieste even giving up is a trade.' }] },
  ],
  svevo_german: [
    { do: (G) => { f(G).german = (f(G).german || 0) + 1; } },
    { if: (G) => f(G).german === 1, steps: [
      L(S, 'it', 'Tedesco{German}? [Ho studiato]{I studied} [in Germania]{in Germany}. Facile{easy}. «Schreibmaschine»: [macchina da scrivere]{typewriter}. «Ausweis»: documenti{papers}. «Hut»: cappello{hat}.'),
      { do: (G) => { ['de:schreibmaschine', 'de:ausweis', 'de:hut', 'it:cappello', 'it:macchina da scrivere', 'de:die schreibmaschine'].forEach((k) => G.lex.learn(k)); } },
      { th: 'Schreibmaschine. It sounds like a typewriter falling down stairs.' }] },
    { if: (G) => f(G).german === 2, steps: [
      L(S, 'it', '«Halt»: fermati{stop}. «Bitte»: [per favore]{+please}. «Weitergehen»: [circolare]{move along}. E{+and} «Höllenmaschine»: [una bomba]{a bomb}. [Non dirla mai]{never say it} [a una guardia]{to a policeman}.'),
      { do: (G) => { ['de:halt', 'de:bitte', 'de:weitergehen', 'de:höllenmaschine', 'de:eine höllenmaschine', 'de:die höllenmaschine'].forEach((k) => G.lex.learn(k)); } },
      { th: 'Schreibmaschine: typewriter. Höllenmaschine: bomb. German keeps them close together, like a careful shopkeeper.' }] },
  ],
  svevo_report: [
    L(S, 'it', 'Allora{well}? [L\'ha guardato]{did he look at it}? [Ha riso]{did he laugh}?'),
    { ch: [
      { t: 'He has read it twice. He says you are a great writer.', say: 'Letto due volte. Grande scrittore.', steps: [
        L(S, 'it', '[Due volte]{two times}?!'), { n: 'The cigarette falls out of his mouth. He does not notice. This has never happened before.' },
        L(S, 'it', '[Un grande scrittore]{a great writer}… Ecco{here}: venti{twenty} corone{crowns}. [E questa]{and this} — questa{this} è{+is} davvero{truly} [l\'ultima]{the last}.'),
        { do: (G) => { f(G).book = 3; G.pay(20); G.gossip.att.svevo += 2; G.autosave(); } }] },
      { t: 'He says it needs more adjectives. (A lie.)', say: 'Dice… più aggettivi.', steps: [
        L(S, 'it', '[Più aggettivi]{more adjectives}… [Lo sapevo]{I knew it}. [Lo sapevo]{I knew it}.'), { n: 'He counts out five crowns “for the trouble” and goes to stand in the wind, where a man can be alone with a cigarette.' },
        { do: (G) => { f(G).book = 3; f(G).svevoSad = true; f(G).lied = true; G.pay(5); } }] },
    ] },
  ],
  // ------------------------------------------------------------------ Zanetti
  zanetti_first: [
    { th: 'Three brass balls. Under them, a very small man looking at me through a very large lens.' },
    L(Z, 'tr', '[Cossa la vol]{what do you want}, picia{little one}? Compro{I buy}, vendo{I sell}, [no regalo]{I do not give away}.'),
    { do: (G) => { f(G).zMet = true; } },
    { go: 'zanetti_hub' },
  ],
  zanetti_away: [
    L(Z, 'tr', '[Xe serà]{it is shut}. [Torno subito]{back at once}. [Anca i strozini]{even moneylenders} [bevi cafè]{drink coffee}.'),
    { th: ['Shut. Something about coffee.', 'Shut. Even moneylenders drink coffee, he says.'] },
  ],
  zanetti_hub: [
    { if: (G) => f(G).machine === 'typewriter' || (f(G).machine === 'sewing' && !f(G).sewingDelivered), steps: [L(Z, 'tr', '[No la voio indrio]{I do not want it back}! Via{away}!')], go: null },
    { if: (G) => f(G).sewingDelivered && f(G).machine === 'sewing', go: 'zanetti_swap' },
    { if: (G) => G.gossip.fear() >= 3 || f(G).haunted, go: 'zanetti_terrified' },
    { if: (G) => { const p = G.gossip.pending('zanetti'); return p && (p.topic === 'curse' || p.topic === 'cheap' || p.topic === 'hats' || p.topic === 'spy' || p.topic === 'ghost') && !f(G)['zHeard' + p.topic]; }, steps: [{ do: (G, c) => { c.p = G.gossip.pending('zanetti'); f(G)['zHeard' + c.p.topic] = true; G.confront('zanetti', c.p); } }] },
    { if: (G) => G.gossip.fear() === 2 && !f(G).zFear2, steps: [{ do: (G) => { f(G).zFear2 = true; } }, L(Z, 'tr', '[Ciacole]{gossip}. [Mi no credo]{I do not believe} [ale ciacole]{in gossip}. …[Vinti corone]{twenty crowns}. [No]{+no}: [vinti e basta]{twenty and that is that}. [Portila via ogi]{take it away today}.')] },
    { if: (G) => G.gossip.fear() === 1 && !f(G).zFear1, steps: [{ do: (G) => { f(G).zFear1 = true; } }, L(Z, 'tr', '[Sfiga]{bad luck}? [Una machina]{a machine}? …[Trentadò]{thirty-two}. [Prezo de amicizia]{a friend\'s price}.')] },
    { ch: [
      { t: 'Say yes please to the chocolates.', guess: 'it:ale ciacole', say: 'Cioccolata? Sì, grazie!', steps: [L(Z, 'tr', 'Ciocolata{chocolate}?! Ciacole{gossip}! [Bla bla bla]{+blah blah blah}! [Questo xe un monte]{this is a pawnshop}, [no una pasticeria]{not a cake shop}!'), { do: teach('it:ale ciacole', 'it:ciacole') }, { th: 'Ciacole: gossip. It is free, it is everywhere, and it is bad for the teeth.' }] },
      { t: 'Show him the pawn ticket.', if: (G) => f(G).ticket && !f(G).priceTold, go: 'zanetti_ticket' },
      { t: (G) => 'Pay the ' + G.price() + ' crowns.', if: (G) => f(G).ticket && f(G).priceTold && G.knowsPrice() && G.S.money >= G.price(), go: 'zanetti_pay' },
      { t: 'Pay the four crowns.', if: (G) => f(G).ticket && f(G).priceTold && !G.knowsPrice() && G.S.money >= 4, go: 'zanetti_four' },
      { t: (G) => 'Twenty crowns, no ticket, no questions?', if: (G) => !f(G).ticket && G.gossip.fear() === 2 && G.S.money >= 20, say: 'Venti corone. Senza biglietto.', go: 'zanetti_pay20' },
      { t: 'Ask for Professor Joyce\'s machine. I have no ticket.', if: (G) => !f(G).ticket && !f(G).askedNoTicket, say: 'La macchina del signor Joyce?', steps: [{ do: (G) => { f(G).askedNoTicket = true; } }, L(Z, 'tr', '[Senza biglieto]{without a ticket}, [no se pol]{it cannot be done}.'), { th: '“No se pol.” The three holiest words in Trieste: It Cannot Be Done.' }] },
      { t: 'Tell him the machine is cursed. (A lie.)', if: (G) => !f(G).zTried, say: 'La macchina… maledetta!', steps: [{ do: (G) => { f(G).zTried = true; f(G).lied = true; } }, L(Z, 'tr', '[Bel tentativo]{nice try}. [Xe trenta ani]{for thirty years} [che scolto]{I have listened to} [ste storie]{these stories}. [Mi credo solo]{I believe only} [a quel che sento in giro]{what I hear around town}.'), { th: ['He does not believe me. Something about what he hears.', 'He believes only what he hears around town. So it has to reach him from someone else. From several someone elses.'] }] },
      { t: 'What are people saying about me?', go: 'ask_gossip' },
      { t: 'Go.' },
    ] },
  ],
  zanetti_ticket: [
    { do: (G) => { f(G).priceTold = true; } },
    L(Z, 'tr', '[Numero]{number} [milenovecentoquatro]{1904}. [La machina del irlandese]{the Irishman\'s machine}.'),
    { if: (G) => G.price() === 40, steps: [L(Z, 'tr', 'Trentasie{thirty-six} corone{crowns}, [più quatro]{+plus four} [de interessi]{of interest}. Quaranta{forty}.')] },
    { if: (G) => G.price() !== 40, steps: [L(Z, 'tr', '[Per ti]{for you}: {price}. [E no dir niente a nissun]{and say nothing to anybody}.')] },
    { if: (G) => !G.knowsPrice(), steps: [{ th: '“…quatro…” Four! Four crowns. Professor Joyce pawned his living for four crowns.' }] },
    { if: (G) => G.knowsPrice(), steps: [{ th: (G) => (G.price() === 40 ? 'Forty crowns. I have ' + G.S.money + '.' : 'A new price. Somebody has been talking.') }] },
    { go: 'zanetti_hub' },
  ],
  zanetti_four: [
    { n: 'I count four crowns onto the counter, one at a time, with dignity.' },
    L(Z, 'tr', 'Quatro{+four}?! QUA-RAN-TA{forty}!'),
    { n: 'He opens and shuts both hands four times. The lens has gone red.' },
    { do: (G) => { G.lex.learn('it:quaranta'); G.lex.learn('it:qua-ran-ta', true); G.gossip.seed('zanetti', 'cheap', 1, 'you', G.S.t, 'the pawnshop'); G.gossip.att.zanetti -= 1; f(G).cheap = true; } },
    { th: 'Forty. Not four. In Italian the difference is one small syllable and thirty-six crowns.' },
  ],
  zanetti_pay: [
    { do: (G) => { G.pay(-G.price()); f(G).paid = true; } },
    L(Z, 'tr', '[Conta giusto]{correctly counted}. Ecco{here}: [la machina]{the machine}. [Con la carta dentro]{with the paper inside}. [Mi no lezo]{I do not read} [roba cussì]{such stuff}.'),
    { th: ['He has the money. He is pushing the machine at me. Something about reading.', 'He says he does not read such stuff. I think he has read all seven pages.'] },
    { do: (G) => G.giveMachine('typewriter') },
  ],
  zanetti_pay20: [
    { do: (G) => { G.pay(-20); f(G).paid = true; } },
    L(Z, 'tr', '[Vinti]{twenty}. [E mi no go visto niente]{and I have seen nothing}.'),
    { go: 'zanetti_which' },
  ],
  zanetti_terrified: [
    { if: (G) => !f(G).haunted, steps: [L(Z, 'tr', '[Go sentì tuto]{I have heard everything}! [In piaza]{in the piazza}, [in cafè]{in the café}, [dala Maria]{from Marija}! [Quela machina]{that machine}!'), { do: (G) => { const p = G.gossip.held.zanetti; if (p.curse) { G.gossip.markReturned('zanetti', 'curse'); if (f(G).lied) f(G).lieBack = true; } } }] },
    L(Z, 'tr', '[Portila via]{take it away}! Gratis{for nothing}! Subito{at once}!'),
    { if: (G) => f(G).ticket, steps: [{ n: 'He reads the number off my ticket without touching it, and fetches the machine with a pair of fire tongs.' }, { do: (G) => G.giveMachine('typewriter') }], go: null },
    { go: 'zanetti_which' },
  ],
  zanetti_which: [
    L(Z, 'tr', 'Quala{which one}? [Quela per scriver]{the one for writing} [o quela per cuser]{or the one for sewing}?! Presto{quick}!'),
    { th: 'Two machines on the shelf. Two words. One of them I need.' },
    { ch: [
      { t: '«Per scriver!»', steps: [{ do: (G) => G.giveMachine('typewriter') }, { n: 'He pushes it across the counter with a broom handle and pulls the shutter down behind it.' }] },
      { t: '«Per cuser!»', steps: [{ do: (G) => G.giveMachine('sewing') }, { n: 'He pushes it across the counter with a broom handle and pulls the shutter down behind it.' }, { th: 'It is heavier than I expected. And it has a wheel. Do typewriters have a wheel?' }] },
      { t: 'Point at the shelf.', steps: [{ do: (G) => G.giveMachine('sewing') }, { n: 'He follows my finger to the nearest machine and shoves it across with a broom handle.' }, { th: 'It is heavier than I expected. And it has a wheel. Do typewriters have a wheel?' }] },
    ] },
  ],
  zanetti_swap: [
    L(Z, 'tr', '[Ancora ti]{you again}! [No la xe quela]{it is not that one}? [Ciapa anca l\'altra]{take the other one too}! [Tute do]{both of them}! Via{away}!'),
    { n: 'The shutter goes up a hand\'s breadth. A typewriter comes out. The shutter comes down on the broom handle.' },
    { do: (G) => G.giveMachine('typewriter') },
  ],
  haunt: [
    { n: 'Lady Burton passes through the counter. Mr Zanetti does not see her. He sees his stock.' },
    { do: (G) => { G.audio.sfx('clack'); setTimeout(() => G.audio.sfx('clack'), 120); setTimeout(() => G.audio.sfx('clack'), 260); setTimeout(() => G.audio.sfx('ding'), 520); } },
    L(Z, 'tr', '[Chi xe]{who is it}? [Chi toca]{who is touching} [la machina]{the machine}?!'),
    { n: 'On the shelf, the typewriter types a line all by itself. The carriage returns. Ding.' },
    L(I, 'en', '[A fair hand]{a fair hand}, [for a tradesman\'s shelf]{for a tradesman\'s shelf}.'),
    L(Z, 'tr', '[Madona santa]{Holy Mother}! [La scrivi da sola]{it writes by itself}!'),
    { do: (G) => { f(G).haunted = true; f(G).hauntT = G.S.t; G.gossip.seed('zanetti', 'curse', 2, 'you', G.S.t, 'the pawnshop'); G.gossip.seed('tonin', 'curse', 3, 'zanetti', G.S.t, 'the pawnshop'); } }, // he tells the newsboy, which is telling everybody
    { go: 'zanetti_terrified' },
  ],
  // ------------------------------------------------------------------ Wachmann Pichler
  police_stop: [
    { do: (G) => { f(G).policeMet = true; G.audio.sfx('whistle'); } },
    L(P, 'de', 'Halt{halt}! [Stehen bleiben]{stand still}! Ausweis{papers}, bitte{please}!'),
    { th: ['He is barking. It has a great many consonants in it.', 'Halt. Papers. Please. I understood a policeman. I am not sure I wanted to.'] },
    { if: (G) => G.gossip.stage('police', 'errand') >= 2, steps: [{ do: (G) => { G.confront('police', { topic: 'errand', stage: G.gossip.stage('police', 'errand') }); } }, { th: (G) => (G.lex.knows('de:höllenmaschine') ? 'Höllenmaschine. A bomb. Professor Joyce asked me to fetch his typewriter, and by the time it crossed the piazza it was a bomb.' : 'He keeps saying “Maschine”. That is the Professor\'s machine. And another word in front of it that I do not like the sound of.') }] },
    { go: 'police_choice' },
  ],
  police_choice: [
    { ch: [
      { t: '“Out-wise? Yes. Very.” Tap the side of my head.', guess: 'de:ausweis', say: 'Da! Mnogu pametna!', steps: [L(P, 'de', '[Sie ist schlau]{she is clever}, [sagt sie]{she says}. [Eine Agentin]{an agent}!'), { n: 'He takes a small grey booklet from his own breast pocket and holds it a hand\'s breadth from my nose. There is a photograph in it. It is of him, being suspicious of the photographer.' }, L(P, 'de', 'Aus-weis{papers}!'), { do: (G) => { teach('de:ausweis')(G); G.gossip.seed('police', 'spy', 1, 'you', G.S.t, G.placeName(G.player.x, G.player.z)); } }, { th: 'Ausweis: papers. I have just told the Imperial and Royal Police that I am cunning.' }, { go: 'police_choice' }] },
      { t: 'Show him the pawn ticket.', if: (G) => f(G).ticket, steps: [L(P, 'de', '[Was ist das]{what is that}? [Ein Pfandschein]{a pawn ticket}… Schreibmaschine{typewriter}… Joyce. [Der Ire]{the Irishman}!'), L(P, 'de', 'Schreibmaschine{typewriter}. [Nicht]{not} Höllenmaschine{infernal machine}. Hm. [Schade]{a pity}. Weitergehen{move along}!'), { do: (G) => { f(G).policeClear = true; G.gossip.held.police.errand = 1; G.lex.learn('de:schreibmaschine'); } }, { th: 'He looks disappointed. I think he has been waiting his whole career for a bomb.' }] },
      { t: '“Schülerin. Herr Joyce. Berlitz.”', if: (G) => G.lex.knows('de:ausweis'), steps: [L(P, 'de', 'Berlitz! [Ich lerne dort]{I am learning there} Italienisch{Italian}! [Dritte Lektion]{third lesson}!'), L(P, 'it', 'Buon… giorno{+good day}. Io{+I}… sono{am}… [una guardia]{a policeman}.'), { do: (G) => { f(G).policeClear = true; G.gossip.att.police += 2; G.gossip.held.police.errand = Math.min(G.gossip.held.police.errand || 0, 1); } }, { th: 'The Empire is learning Italian. It has reached lesson three.' }] },
      { t: 'Show him a page of the Professor\'s chapter.', if: (G) => f(G).machine === 'typewriter', steps: [L(P, 'de', '[Das ist]{that is} [kein Deutsch]{not German}. [Das ist]{that is} [auch kein Englisch]{not English either}. [Das ist ein Code]{that is a code}!'), { do: (G) => { G.gossip.seed('police', 'spy', 2, 'you', G.S.t, G.placeName(G.player.x, G.player.z)); f(G).policeSus = true; } }, { th: 'Professor Joyce will be pleased. He has always wanted a serious reader.' }] },
      { t: 'Curtsey and say “Dobar den.”', steps: [L(P, 'de', 'Was{what}? [Sprechen Sie Deutsch]{do you speak German}? [Nein]{no}? [Natürlich nicht]{naturally not}.'), { n: 'He writes for a long time in a small book. He writes my height. He writes the wind.' }, { do: (G) => { G.gossip.seed('police', 'spy', 1, 'you', G.S.t, G.placeName(G.player.x, G.player.z)); f(G).policeSus = true; } }] },
      { t: 'Run.', steps: [{ do: (G) => G.policeChase() }] },
    ] },
  ],
  police_caught: [
    L(P, 'de', '[Weglaufen]{running away}! [Vor einem Beamten]{from an official}! [Das kommt ins Protokoll]{that goes in the report}!'),
    { do: (G) => { G.gossip.seed('police', 'spy', 2, 'you', G.S.t, G.placeName(G.player.x, G.player.z)); G.gossip.att.police -= 1; } },
    { go: 'police_choice' },
  ],
  police_machine: [
    { do: (G) => { f(G).policeMachine = true; G.audio.sfx('whistle'); G.forceDrop(); G.panic(); } },
    L(P, 'de', 'Halt{halt}! [Die Höllenmaschine]{the infernal machine}! Hinstellen{put it down}! Langsam{slowly}!'),
    { n: 'I put it down. Slowly. The whole Corso remembers an appointment elsewhere.' },
    { n: 'He draws his sabre and prods the space bar. Clack. He prods the carriage lever. DING.' },
    { do: (G) => { G.audio.sfx('clack'); setTimeout(() => G.audio.sfx('ding'), 500); G.gossip.markReturned('police', 'errand'); } },
    { th: 'He has arrested a typewriter.' },
    { ch: [
      { t: '“Yes! Holy machine!” Cross myself.', guess: 'de:die höllenmaschine', say: 'Da, da! Sveta mašina!', steps: [{ n: 'He takes off his helmet. Then he remembers the word he actually said, and puts it on again, faster.' }, L(P, 'de', '[Heilig]{holy}?! HÖLLEN-maschine{infernal machine}! Bumm{+boom}!'), { do: (G) => { teach('de:die höllenmaschine', 'de:höllenmaschine')(G); G.losePages(1, false); f(G).policeClear = true; G.gossip.held.police.errand = 2; } }, L(P, 'de', '[Ein Blatt]{one sheet} [als Beweis]{as evidence}. Weitergehen{move along}!'), { th: '“Boom” is the same in every language. One page of the chapter has gone to Vienna, as a hymn.' }] },
      { t: '“Schreibmaschine! Nicht Höllenmaschine!”', if: (G) => G.lex.knows('de:schreibmaschine') && G.lex.knows('de:höllenmaschine'), steps: [L(P, 'de', 'Schreib…maschine{typewriter}. [Aha]. [Für Buchstaben]{for letters}.'), L(P, 'de', '[Das Protokoll]{the report} [wird berichtigt]{will be corrected}. [In dreifacher Ausfertigung]{in triplicate}. Weitergehen{move along}!'), { do: (G) => { f(G).policeClear = true; G.gossip.held.police.errand = 1; } }, { th: 'I have corrected the Imperial and Royal Police in their own language. I shall have to sit down.' }] },
      { t: 'Press a key, to show him it is only a typewriter.', steps: [{ n: 'I type the only thing I can spell: N E D A. He reads the page above it, over my shoulder, moving his lips.' }, L(P, 'de', '[Das ist]{that is} [kein Deutsch]{not German}. [Das ist]{that is} [auch kein Englisch]{not English either}.'), L(P, 'de', '[Zwei Blätter]{two sheets} [als Beweis]{as evidence}. Weitergehen{move along}!'), { do: (G) => { G.losePages(2, false); f(G).policeClear = true; G.gossip.held.police.errand = 2; } }, { th: 'Two pages of the chapter are now evidence. Somewhere in Vienna a clerk is going to have a very strange afternoon.' }] },
      { t: 'Show him the pawn ticket.', if: (G) => f(G).ticket, steps: [L(P, 'de', '[Ein Pfandschein]{a pawn ticket}. Schreibmaschine{typewriter}. [Ordnungsgemäß]{all in order}. [Schade]{a pity}. Weitergehen{move along}!'), { do: (G) => { f(G).policeClear = true; G.gossip.held.police.errand = 1; G.lex.learn('de:schreibmaschine'); } }] },
    ] },
    { do: (G) => G.calm() },
  ],
  // ------------------------------------------------------------------ Tonin
  tonin_hub: [
    L(T, 'tr', '[Ultima edizion]{latest edition}! [Cossa te sa]{what do you know}, mula{girl}? Pago{I pay} [per le notizie]{for news}!'),
    { ch: [
      { t: 'Sell him the truth: Joyce pawned his typewriter.', if: (G) => !f(G).soldTruth, say: 'Il professore… la macchina… Zanetti.', steps: [{ do: (G) => { f(G).soldTruth = true; G.pay(1); } }, L(T, 'tr', 'Vecia{old news}! [Lo sa tuti]{everybody knows it}. [Una corona]{one crown}, [per la fadiga]{for the effort}.')] },
      { t: 'Sell him a lie: the typewriter is cursed.', if: (G) => f(G).zMet && !G.gossip.stage('tonin', 'curse'), say: 'La macchina è… maledetta.', steps: [{ do: (G) => { G.gossip.seed('tonin', 'curse', 1, 'you', G.S.t, G.placeName(G.player.x, G.player.z)); f(G).lied = true; G.pay(3); } }, L(T, 'tr', 'Maledeta{cursed}?! [Tre corone]{three crowns}! [Questa la va in prima pagina]{this goes on the front page}!'), { th: 'It came out of my mouth before I had finished thinking it. He is already running.' }] },
      { t: 'Buy a newspaper. (1 crown)', if: (G) => G.S.money >= 1 && !G.has('news'), steps: [{ do: (G) => { G.pay(-1); G.addItem('news'); G.readNews(); } }, L(T, 'tr', '«Il Piccolo»! [Tuto vero]{all true}, [quasi]{nearly}!')] },
      { t: 'What are people saying about me?', go: 'ask_gossip' },
      { t: 'Go.' },
    ] },
  ],
  // ------------------------------------------------------------------ Lady Burton (d. 1896)
  isabel_first: [
    { th: 'A lady in black is standing in the Roman arch. The bora blows straight through her, and her veil streams the wrong way.' },
    L(I, 'en', '[Good morning]{+good morning}, child{child}. [You can see me]{you can see me}. [How]{how} inconvenient{inconvenient}.'),
    L(I, 'en', 'This{+this} is{+is} [my husband\'s arch]{my husband\'s arch}. Richard\'s{Richard\'s}. [They named it]{they named it} [for him]{for him}.'),
    { th: (G) => (f(G).readArch ? 'The sign says nobody knows who Riccardo was. I decide not to mention the sign.' : 'Arco di Riccardo. Richard\'s Arch. It is Roman. I do not think her husband was Roman.') },
    L(I, 'en', '[I burned]{I burned} [his manuscripts]{his manuscripts}, [you know]{+you know}. [For his own good]{for his own good}. One{+one} does{does} miss{miss} it{it}.'),
    { do: (G) => { f(G).isabelMet = true; G.gossip.witness('ghost', 1, G.player.x, G.player.z, G.people.witnesses(), G.S.t, 22); } },
    { go: 'isabel_hub' },
  ],
  isabel_hub: [
    { if: (G) => f(G).deal && !f(G).haunted, steps: [L(I, 'en', '[I am going]{I am going}, child{child}. [A Lady]{a Lady} [does not hurry]{does not hurry}.')], go: null },
    { ch: [
      { t: 'Madam… are you dead?', if: (G) => !f(G).askedDead, say: 'You… dead?', steps: [{ do: (G) => { f(G).askedDead = true; } }, L(I, 'en', 'Since{since} [eighteen ninety-six]{1896}. [Do not]{+do not} stare{stare}; [it is]{+it is} rude{rude}.')] },
      { t: 'Tell her what the sign says about Riccardo.', if: (G) => f(G).readArch && !f(G).toldSign, steps: [{ do: (G) => { f(G).toldSign = true; } }, L(I, 'en', '[The sign]{the sign} is{+is} mistaken{mistaken}.'), { n: 'The temperature under the arch, which was low, becomes personal.' }] },
      { t: 'Ask her to frighten the pawnbroker.', if: (G) => f(G).zMet && !f(G).deal && f(G).machine !== 'typewriter', say: 'Please. Zanetti. Boo?', go: 'isabel_deal' },
      { t: 'Go. Politely. Backwards.' },
    ] },
  ],
  isabel_deal: [
    L(I, 'en', 'Haunt{haunt} [a tradesman]{a tradesman}? [I am]{+I am} [a Lady]{a Lady}. …What{+what} [would you]{would you} pay{pay}?'),
    L(I, 'en', '[Bring me]{bring me} something{something} [to burn]{to burn}. [A manuscript]{a manuscript}. [An indecent one]{an indecent one}, [for preference]{for preference}.'),
    { th: ['She wants something. To… burn? A manu-script. I know one manuscript in all Trieste.', 'She wants a manuscript to burn. An indecent one. I know exactly one manuscript in Trieste, and I am told it is very indecent.'] },
    { go: 'isabel_offer' },
  ],
  isabel_offer: [
    { ch: [
      { t: 'Promise her the Professor\'s chapter.', say: 'Yes. Manuscript. Joyce.', steps: [L(I, 'en', '[An Irishman]{an Irishman}. [It will]{it will} [burn beautifully]{burn beautifully}. [Very well]{very well}.'), { do: (G) => { f(G).deal = 'chapter'; G.isabelToPawn(); G.autosave(); } }, { th: 'I have just sold a chapter I do not own to a woman who is not alive. Father would say I am settling in.' }] },
      { t: 'An innocent one? Offer my English exercise book.', guess: 'en:an indecent one', say: 'Innocent! Very innocent!', steps: [{ do: (G) => G.burnFx() }, L(I, 'en', '«[The cat]{+the cat} is{+is} [on the table]{on the table}.» …Innocent{innocent}, [I grant you]{I grant you}. [I said]{I said} INDECENT{indecent}, child{child}.'), { do: teach('en:an indecent one') }, { n: 'Three weeks of homework go up in one small, well-behaved flame.' }, { go: 'isabel_offer' }] },
      { t: 'Offer today\'s newspaper instead.', if: (G) => G.has('news'), steps: [{ do: (G) => { G.dropItem('news'); G.burnFx(); f(G).newsBurned = true; } }, L(I, 'en', 'Journalism{journalism}. [It burns]{it burns} [too quickly]{too quickly}. [A beginning]{a beginning}. [Now]{+now}, [the manuscript]{the manuscript}.')] },
      { t: 'No. Not that.', steps: [L(I, 'en', '[Then]{then} [good morning]{+good morning}.')] },
    ] },
  ],
  // ------------------------------------------------------------------ shared
  ask_gossip: [{ do: (G, c) => G.askGossip(c.npc) }],
  hat_return: [{ do: (G, c) => G.returnHat(c.npc) }],
  // ------------------------------------------------------------------ endings
  ending_joyce: [
    { do: (G) => { f(G).ending = true; } },
    { n: 'I set the machine on the marble. Professor Joyce lays both hands on it, the way a priest does, or a piano tuner.' },
    { if: (G) => G.gossip.stage('joyce', 'curse') >= 2, steps: [L(J, 'it', '[È vero]{is it true} [che scrive da sola]{that it writes by itself}? Magari{if only}! [Che scriva lei]{let it write} [il capitolo]{the chapter}!'), { do: (G) => { G.gossip.markReturned('joyce', 'curse'); if (cursedIt(G)) f(G).lieBack = true; } }, { th: (G) => (cursedIt(G) ? 'My own lie, home again by way of the whole town, asking after its supper.' : 'I never said it was cursed. In Trieste that is no obstacle to having said it.') }] },
    { if: (G) => G.gossip.stage('joyce', 'sewing') >= 2, steps: [L(J, 'it', '[Stamattina]{this morning} [tre persone]{three people} [mi hanno portato]{have brought me} [i pantaloni]{their trousers}. Perché{why}?'), { do: (G) => G.gossip.markReturned('joyce', 'sewing') }] },
    { if: (G) => f(G).deal === 'chapter', go: 'ending_ghost' },
    { if: (G) => G.S.pages >= 4, go: 'ending_a' },
    { go: 'ending_wind' },
  ],
  ending_ghost: [
    { do: (G) => G.isabelAppear() },
    { n: 'The gas lamps dip. Between the scaffolding and the counter there is suddenly a great deal of black silk.' },
    L(I, 'en', '[The chapter]{the chapter}, child{child}. [We agreed]{we agreed}.'),
    { ch: [
      { t: 'Give her the chapter. A promise is a promise.', steps: [{ do: (G) => { f(G).burned = 'chapter'; G.burnFx(true); } }, { go: 'ending_b' }] },
      { t: 'Offer her Signor Schmitz\'s novel instead.', if: (G) => G.has('book'), steps: [
        L(I, 'en', '[A novel]{a novel}? [By a paint manufacturer]{by a paint manufacturer}? …[It will do]{it will do}.'),
        { do: (G) => { f(G).burned = 'book'; G.dropItem('book'); G.burnFx(true); } },
        { n: '“Senilità” burns slowly and with dignity, like a book that expected nothing else.' },
        { th: 'Signor Schmitz says nobody has read it. Now somebody has done something with it.' },
        { if: (G) => G.S.pages >= 4, go: 'ending_a' }, { go: 'ending_wind' }] },
    ] },
  ],
  ending_a: [{ do: (G) => G.finish('A') }],
  ending_b: [{ do: (G) => G.finish('B') }],
  ending_wind: [
    { n: (G) => 'He counts the pages. He counts them again. There are ' + G.S.pages + ' of seven. The rest are in the Adriatic, or in Vienna, or on a policeman.' },
    { do: (G) => { f(G).burned = 'wind'; G.finish('B'); } },
  ],
};

/** Did Neda herself start the story that the machine is cursed? */
function cursedIt(G) { return !!f(G).zTried || G.gossip.chain.some((c) => c.topic === 'curse' && c.from === 'you' && c.to !== 'zanetti'); }

/** Which node to open when the player talks to somebody. */
export function talkNode(G, npc) {
  const F = G.S.flags, id = npc.id;
  if (!npc.named) return 'hat_return';
  if (G.hatsHeld.some((h) => h.owner === npc)) return 'hat_return';
  if (id === 'joyce') { if (!F.intro) return 'joyce_intro'; if (!F.briefed) return 'joyce_after'; if (G.S.carry === 'typewriter') return 'ending_joyce'; if (G.S.carry === 'sewing') return 'joyce_sewing'; return 'joyce_idle'; }
  if (id === 'docker') return F.dockerMet ? 'docker_hub' : 'docker_first';
  if (id === 'marija') return F.marijaMet ? 'marija_hub' : 'marija_first';
  if (id === 'svevo') return F.svevoMet ? 'svevo_hub' : 'svevo_first';
  if (id === 'zanetti') { if (!npc.inBooth) return 'zanetti_away'; return F.zMet ? 'zanetti_hub' : 'zanetti_first'; }
  if (id === 'police') return F.policeMet ? 'police_idle' : 'police_stop';
  if (id === 'tonin') return 'tonin_hub';
  if (id === 'isabel') return F.isabelMet ? 'isabel_hub' : 'isabel_first';
  return null;
}
NODES.police_idle = [
  { if: (G) => G.S.carry === 'typewriter' && !f(G).policeClear && !f(G).policeMachine && G.gossip.stage('police', 'errand') >= 3, go: 'police_machine' },
  { if: (G) => f(G).policeClear, steps: [L(P, 'de', '[Die Schülerin]{the pupil}! [Grüß Gott]{good day}. Weitergehen{move along}, bitte{please}.')], go: null },
  L(P, 'de', '[Ich beobachte Sie]{I am watching you}. [Dienst ist Dienst]{duty is duty}.'),
  { ch: [{ t: 'What are people saying about me?', go: 'ask_gossip' }, { t: 'Try again with the papers.', go: 'police_choice' }, { t: 'Go.' }] },
];

/** Signs that can be studied. Slovene is transparent to Neda, so a trilingual sign is a small Rosetta stone. */
export const SIGNS = {
  typewriter: { title: 'MACCHINE DA SCRIVERE · Schreibmaschinen · Pisalni stroji', th: 'Pisalni stroji: writing machines. So “macchine da scrivere” is the same, and so is that German avalanche: Schreibmaschinen.', learn: ['it:macchine da scrivere', 'it:scrivere', 'it:da scrivere', 'de:schreibmaschinen', 'de:schreibmaschine', 'de:die schreibmaschine'] },
  hats: { title: 'CAPPELLI · Hüte · Klobuki', th: 'Klobuki: hats. Cappelli. Hüte. Three words, and the wind wants all of them.', learn: ['it:cappelli', 'it:cappello', 'de:hüte', 'de:hut'] },
  tabak: { title: 'K.K. TABAK-TRAFIK · Tabacchi · Tobak', th: 'Tobak. The Emperor sells the tobacco himself here. “K.K.” is on everything, like dust.', learn: ['it:tabacchi', 'de:tabak'] },
  bread: { title: 'PANE · Brot · Kruh', th: 'Kruh, pane, Brot. I could ask for bread in three languages now and pay for it in none.', learn: ['it:pane', 'de:brot'] },
  pawn: { title: 'PEGNI · Pfandleihe · Zastavljalnica', th: 'Zastavljalnica: the place where you leave things as a pledge. Pegni. Pfandleihe.', learn: ['it:pegni', 'de:pfandleihe'] },
  gov: { title: 'I.R. LUOGOTENENZA · K.K. Statthalterei · C.kr. Namestništvo', th: 'Namestništvo: the Governor\'s office. In German it has more consonants, as befits a government.', learn: ['de:statthalterei'] },
  tailor: { title: 'SARTORIA · Schneiderei · Krojač', th: 'Krojač: a tailor. Sartoria. Schneiderei.', learn: ['it:sartoria', 'de:schneiderei'] },
  pharm: { title: 'FARMACIA · Apotheke · Lekarna', th: 'Lekarna: medicines. Farmacia. Apotheke.', learn: ['it:farmacia', 'de:apotheke'] },
  arch: { title: 'ARCO DI RICCARDO — chi era Riccardo? Nessuno lo sa.', th: '“Who was Riccardo? Nobody knows.” Somebody went to the trouble of painting that on a board.', learn: [], flag: 'readArch' },
};

export function objective(G) {
  const F = G.S.flags, S = G.S;
  if (!F.intro) return 'Find Professor Joyce in the unfinished Caffè San Marco.';
  if (!F.briefed) return 'Hear the Professor out.';
  if (S.carry === 'typewriter') return 'Carry the typewriter to Professor Joyce at the Caffè San Marco. Brace in the gusts. Keep the pages. (' + S.pages + '/7)';
  if (F.machine === 'typewriter') return 'The typewriter is where you left it. Pick it up and get it to the Caffè San Marco.';
  if (F.machine === 'sewing' && !F.sewingDelivered && S.carry !== 'sewing') return 'The machine is where you left it. Pick it up and get it to the Caffè San Marco.';
  if (S.carry === 'sewing') return 'Carry the machine to Professor Joyce at the Caffè San Marco.';
  if (F.sewingDelivered && F.machine === 'sewing') return 'That was a sewing machine. Go back to Zanetti for the one that writes.';
  if (F.deal && !F.haunted) return 'Lady Burton is on her way to the pawnshop. Be there when she arrives.';
  const parts = [];
  if (!F.ticket) parts.push(F.dockerMet ? (F.msg === 'carry' ? 'Give Jože\'s message to Marija the bread-woman, then go back to him for the pawn ticket.' : 'Go back to Jože at the canal for the pawn ticket.') : 'Find the “mountain in a cap” who caught the Professor\'s hat at the Red Bridge. The pawn ticket is in the hatband.');
  if (!F.zMet) parts.push('Find the pawnshop under three brass balls in the Old Town, by the arch.');
  else if (F.ticket && !F.priceTold) parts.push('Show Zanetti the ticket.');
  else if (F.ticket) parts.push(G.knowsPrice() ? 'Zanetti wants ' + G.price() + ' crowns. You have ' + S.money + '.' : 'Zanetti wants four crowns. (That is what it sounded like.)');
  if (F.zMet) parts.push('Or make him want to be rid of it: he believes only what he hears around town.');
  return parts.join(' ');
}

/** What Neda calls people before she knows who they are. */
const STRANGER = { docker: ['dockerMet', 'A mountain in a cap'], marija: ['marijaMet', 'A woman with bread on her head'], police: ['policeMet', 'A policeman with a moustache'], isabel: ['isabelMet', 'A lady in black'], zanetti: ['zMet', 'A very small pawnbroker'] };
export function nameOf(G, id) { const k = STRANGER[id]; return k && !G.S.flags[k[0]] ? k[1] : NAMES[id]; }

const WHERE = {
  joyce: 'thin man, round glasses, white shoes — inside the unfinished Caffè San Marco', docker: 'enormous docker, a tiny straw hat on top of his cap — canal quay, by the red bridge', marija: 'headscarf, basket of rolls on her head — she walks her round',
  svevo: 'stout gentleman, always on his last cigarette — he walks his round', zanetti: 'under three brass balls, in the Old Town near the arch', tonin: 'the newsboy — he is never in one place',
};
/** Where the wayfinder points: the next useful step, mirroring objective(). {id, x, z, name, look, h, near} */
export function wayTarget(G) {
  const S = G.S, F = S.flags;
  const who = (id, look) => { const n = G.npc(id); return { id, x: n.x, z: n.z, name: nameOf(G, id), look: look || WHERE[id], h: 2.7 }; };
  const spot = (id, x, z, name, look, h = 2.2, near = 1.8) => ({ id, x, z, name, look, h, near });
  const pawn = (look) => spot('pawn', POI.pawn.x, POI.pawn.z, 'Zanetti\'s pawnshop', (G.npc('zanetti').inBooth ? '' : 'He is out for coffee and will be back — ') + (look || WHERE.zanetti), 4.4, 3.4);
  const prop = (k, name) => { const q = S.props[k]; return q ? spot('prop_' + k, q.x, q.z, name, 'where I put it down', 1.6) : null; };
  if (!F.briefed) return who('joyce');
  if (S.carry === 'typewriter' || S.carry === 'sewing') return who('joyce', 'bring him the machine — inside the Caffè San Marco');
  if (F.machine === 'typewriter') return prop('typewriter', 'The typewriter') || who('joyce');
  if (F.machine === 'sewing') return F.sewingDelivered ? pawn('ask for the one that writes') : prop('sewing', 'The machine') || who('joyce');
  if (S.carry === 'crate') return spot('stalls', -60, -129.4, 'The market stalls', 'put the oranges down here, dry — far side of the canal', 2.6, 4);
  if (F.deal && !F.haunted) return pawn('Lady Burton is expected');
  const fear = G.gossip.fear();
  if (F.zMet && (F.haunted || fear >= 3)) return pawn('he has heard enough to give it away');
  if (!F.ticket) {
    if (F.zMet && fear === 2 && S.money >= 20) return pawn('frightened enough to take twenty, no ticket');
    if (F.dockerMet && F.msg === 'carry') return who('marija', 'give her Jože\'s message — headscarf, basket of rolls on her head');
    return who('docker', F.dockerMet ? 'he owes me a pawn ticket — canal quay, by the red bridge' : null);
  }
  if (!F.zMet || !F.priceTold) return pawn(F.zMet ? 'show him the ticket' : null);
  if (S.money >= (G.knowsPrice() ? G.price() : 4)) return pawn('I can pay him');
  // short of money: honest work first, then the other kind
  if (!F.book) return who('svevo', 'he has money, and a novel nobody has read — stout, smoking');
  if (F.book === 1) return who('joyce', 'show him Signor Schmitz\'s novel');
  if (F.book === 2) return who('svevo', 'tell him what the Professor said');
  if (F.crate === 1 && S.props.crate) return spot('prop_crate', S.props.crate.x, S.props.crate.z, 'A crate of oranges', 'five crowns if it crosses the bridge dry', 1.6);
  if (!F.crate) return who('docker', 'he pays for carrying — canal quay, by the red bridge');
  if ((F.cigs || 0) < 3) return who('svevo', 'he pays to have his last cigarette taken away');
  if (!G.gossip.stage('marija', 'curse')) return who('marija', 'tell her something about that machine, and she will tell nobody');
  if (!G.gossip.stage('tonin', 'curse')) return who('tonin', 'he pays for news, and is not particular — the newsboy');
  return spot('arch', POI.arch.x, POI.arch.z, 'The Roman arch', 'somebody there might frighten a pawnbroker', 5, 4);
}
export { TOPICS, CONFRONT, NAMES };
