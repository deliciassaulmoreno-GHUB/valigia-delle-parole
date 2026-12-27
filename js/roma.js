'use strict';
// ============================================================
//  LUGARES. Cada zona: su planta (norte arriba), su gente, sus puertas y sus carteles.
//  Suelo: . hierba  , hierba alta  l césped  f flores  = tierra  s adoquín romano  g travertino
//   p empedrado  c acera  w grava  a asfalto  x y pasos de peatones  b puente  e escalones  ~ agua
//  Lógica: # sólido  D puerta  S cartel
//  Para añadir una ciudad: un archivo como firenze.js (planta, fichas, retos, carteles y estación).
// ============================================================
const WALK = '.,=pBfZkclwatbexynsg';
class MB {
  constructor(w, h, fill = '.') { this.w = w; this.h = h; this.gnd = Array.from({ length: h }, () => Array(w).fill(fill)); this.til = this.gnd.map(r => [...r]); this.trees = []; this.props = []; this.bld = []; this.doors = {}; this.signs = {}; }
  r(c, x, y, w = 1, h = 1) { for (let b = Math.max(0, y); b < Math.min(this.h, y + h); b++) for (let a = Math.max(0, x); a < Math.min(this.w, x + w); a++) this.gnd[b][a] = this.til[b][a] = c; return this; }
  solid(x, y, w = 1, h = 1) { for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) if (this.til[b] && this.til[b][a] !== undefined) this.til[b][a] = '#'; return this; }
  T(k, ...xy) { for (let i = 0; i < xy.length; i += 2) { this.trees.push([k, xy[i], xy[i + 1]]); this.solid(xy[i], xy[i + 1], 2, 2); } return this; }
  F(kinds, x, y, w, h, dens = 1) { const ok = (a, b) => this.til[b] && '.l'.includes(this.til[b][a] || '#'), ks = kinds.split(' ');
    for (let b = y; b < y + h - 1; b++) for (let a = x; a < x + w - 1; a++) if (ok(a, b) && ok(a + 1, b) && ok(a, b + 1) && ok(a + 1, b + 1) && (dens === 1 || (a % 3 === 0 && b % 3 === 0 && h01(a, b, 8) < dens))) this.T(ks[hash(a, b, 6) % ks.length], a, b);
    if (dens === 1) for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) if (ok(a, b)) this.p('bush_leaf', a, b); return this; }
  p(k, ...xy) { for (let i = 0; i < xy.length; i += 2) { this.props.push([k, xy[i], xy[i + 1]]); this.solid(xy[i], xy[i + 1]); } return this; }
  b(t, x, y, w, d, o = {}) { const { id, ...q } = o; this.bld.push({ t, x, y, w, d, o: q }); this.solid(x, y, w, d); if (id) this.door(id, x + q.door, y + d - 1); return this; }
  door(id, x, y) { this.til[y][x] = 'D'; this.doors[x + ',' + y] = id; return this; }
  sign(id, x, y) { this.p('sign', x, y); this.til[y][x] = 'S'; this.signs[x + ',' + y] = id; return this; }
  look(id, ...xy) { for (let i = 0; i < xy.length; i += 2) { this.til[xy[i + 1]][xy[i]] = 'S'; this.signs[xy[i] + ',' + xy[i + 1]] = id; } return this; }
  hb(c, x, y, w, h) { this.r(c, x, y, w, h); this.bld.push({ t: 'rail', x, y: y - 1, w, d: 1, o: {}, up: -5 }, { t: 'rail', x, y: y + h - 1, w, d: 1, o: {}, front: 1 }); return this; }
}
const PLANTAS = {
  // Coliseo en el centro, arco de Constantino al suroeste, el Foro al oeste y Via dei Fori Imperiali hacia el norte
  colosseo() {
    const m = new MB(44, 42); m.r('s', 13, 9, 27, 14).r('c', 13, 0, 8, 10).r('a', 14, 0, 6, 9).r('x', 14, 8, 6, 1).r('g', 18, 15, 22, 4);
    m.b('colosseo', 21, 10, 16, 6).look('colosseo', 28, 15, 29, 15);
    // el Foro y el Palatino
    m.r('=', 1, 6, 12, 14).r('p', 5, 4, 3, 17).b('tempio', 1, 4, 4, 1, { n: 4, fr: 1 }).b('tempio', 9, 6, 3, 1).b('muro', 1, 10, 4, 1, { rot: 1 }).b('muro', 8, 13, 3, 1, { rot: 1 }).p('colonna', 1, 14, 3, 14, 1, 17, 3, 17, 9, 17, 11, 17).p('rota', 9, 10, 11, 10, 11, 14, 4, 8).p('capitel', 9, 15, 2, 12);
    m.sign('foro', 12, 11).b('arco', 13, 19, 7, 2).look('arco', 16, 20).r('g', 13, 21, 8, 2);
    // metro y colina del Oppio
    m.r('c', 21, 3, 9, 4).b('metro', 23, 3, 3, 1, { door: 1, txt: 'COLOSSEO', id: 'metro' }).r('c', 20, 4, 3, 3).r('s', 19, 7, 12, 3).p('farola', 21, 6, 12, 8).p('vespa', 28, 4, 29, 6);
    m.r('l', 31, 0, 13, 9).r('p', 38, 9, 3, 18).T('pino', 32, 1, 36, 3, 41, 4, 33, 6, 40, 8);
    // calle del Celio
    m.r('s', 0, 24, 44, 1).r('s', 0, 31, 44, 4).r('s', 22, 23, 3, 9).r('s', 0, 20, 4, 14).r('s', 38, 23, 4, 10).r('l', 4, 21, 9, 4).T('pino', 5, 21, 9, 22).T('cipres', 13, 23, 17, 23).r('s', 4, 25, 34, 2);
    m.b('palazzo', 4, 27, 6, 4, { n: 3, col: 'rosa', door: 2, txt: 'PENSIONE', id: 'pensione' }).b('palazzo', 10, 27, 6, 4, { n: 2, col: 'ocra', door: 2, awn: 'red', txt: 'BAR', id: 'bar' }).b('palazzo', 16, 27, 6, 4, { n: 3, col: 'crema', hiedra: 1 });
    m.b('palazzo', 25, 27, 7, 4, { n: 3, col: 'ocra', terraza: 1 }).b('palazzo', 32, 27, 6, 4, { n: 2, col: 'rosa', awn: 'leaf', txt: 'FIORI' }).p('maceta', 32, 31, 37, 31, 9, 31, 24, 27).p('tavolo', 16, 32).p('nasone', 22, 25).p('farola', 3, 26, 20, 31, 38, 31).p('banco', 26, 34, 33, 34).p('vespa', 27, 31);
    m.r('.', 0, 35, 44, 7).r('=', 20, 35, 3, 7).r(',', 7, 36, 12, 4).r(',', 24, 36, 13, 4).T('pino', 2, 36, 40, 36).T('cipres', 19, 38, 23, 39).sign('parco', 23, 35);
    m.p('capitel', 24, 19).p('farola', 21, 18, 37, 18).F('pino leaf', 0, 0, 13, 4).F('leaf pino', 41, 0, 3, 31).F('leaf', 0, 40, 44, 2).F('leaf', 31, 0, 13, 1).F('leaf', 21, 0, 10, 3);
    return Object.assign(m, { npc: { giulia: [22, 20, 'down'], nonna: [35, 32, 'down'], barista: [13, 31, 'down'], centurione: [26, 17, 'down'], vigile: [20, 10, 'left'], turista: [15, 22, 'down'], bimbo: [28, 33, 'right'] }, exits: [{ to: 'centro', x: [14, 19], y: [0, 0], tx: 22, ty: 39 }], arrive: [20, 22] });
  },
  // Fontana di Trevi al noreste, el Panteón al oeste, Pasquino junto a Piazza Navona y Via del Corso en medio
  centro() {
    const m = new MB(46, 42, 's'); m.r('c', 20, 0, 1, 42).r('c', 25, 0, 1, 42).r('a', 21, 0, 4, 42).r('x', 21, 13, 4, 2).r('x', 21, 30, 4, 2);
    m.b('trevi', 29, 5, 13, 4).r('~', 29, 9, 13, 2).solid(29, 9, 13, 2).look('trevi', 34, 10, 35, 10, 36, 10).r('g', 28, 11, 15, 2).p('banco', 28, 13, 42, 13);
    m.b('palazzo', 26, 1, 5, 3, { n: 2, col: 'rosa' }).solid(26, 0, 20, 5).b('palazzo', 42, 5, 4, 4, { n: 3, col: 'ocra' }).b('palazzo', 26, 5, 3, 4, { n: 3, col: 'crema' });
    m.b('palazzo', 27, 18, 7, 4, { n: 2, col: 'crema', awn: 'sakura', txt: 'GELATERIA', door: 3, id: 'gelateria' }).b('palazzo', 34, 18, 6, 4, { n: 3, col: 'ocra', awn: 'blue', txt: 'MODA', door: 2, id: 'negozio' }).b('palazzo', 40, 18, 6, 4, { n: 2, col: 'rosa', hiedra: 1 });
    m.b('palazzo', 0, 3, 6, 4, { n: 3, col: 'ocra' }).b('palazzo', 6, 3, 7, 4, { n: 2, col: 'rosa', terraza: 1 }).b('palazzo', 13, 3, 7, 4, { n: 3, col: 'crema', awn: 'verm', txt: 'LIBRI', door: 3, id: 'libreria' }).solid(0, 0, 20, 3);
    m.b('pantheon', 5, 14, 11, 5).look('pantheon', 10, 18).r('g', 5, 19, 11, 1).b('fontana', 9, 22, 4, 2, { ob: 1 }).b('palazzo', 16, 15, 4, 4, { n: 3, col: 'ocra' }).b('palazzo', 0, 15, 4, 4, { n: 3, col: 'rosa' }).p('tavolo', 17, 21, 18, 23).p('farola', 4, 20, 16, 20, 26, 14, 44, 13);
    m.p('pasquino', 3, 26).look('pasquino', 3, 26).p('maceta', 2, 26, 4, 26);
    m.b('palazzo', 5, 32, 6, 4, { n: 3, col: 'crema', door: 2, txt: 'PENSIONE', id: 'pensione' }).b('palazzo', 11, 32, 8, 4, { n: 2, col: 'ocra', hiedra: 1 }).b('palazzo', 0, 32, 5, 4, { n: 3, col: 'rosa' }).p('vespa', 12, 28, 14, 28).p('nasone', 18, 29).p('farola', 19, 31, 6, 28).p('banco', 8, 36, 14, 36);
    m.r('l', 28, 26, 16, 13).r('=', 34, 26, 3, 13).r(',', 29, 28, 5, 9).r(',', 38, 28, 5, 9).T('pino', 28, 25, 42, 25, 31, 37, 39, 37).p('capitel', 33, 27, 37, 27).sign('villa', 33, 25).F('leaf pino', 44, 24, 2, 18).F('leaf', 26, 39, 20, 3).F('leaf', 0, 38, 20, 4);
    m.r('s', 0, 28, 5, 3);
    return Object.assign(m, { npc: { foto: [37, 12, 'up'], gelataia: [32, 22, 'down'], signora: [38, 22, 'down'], nonno: [14, 21, 'left'], studentessa: [15, 8, 'down'], bimba: [41, 15, 'left'], pasquino2: [5, 27, 'left'] }, exits: [{ to: 'colosseo', x: [21, 24], y: [41, 41], tx: 16, ty: 2 }, { to: 'trastevere', x: [0, 0], y: [28, 30], tx: 40, ty: 2 }], arrive: [22, 38] });
  },
  // El Tíber separa Trastevere (oeste) de la Bocca della Verità (este); Santa Maria en su plaza y el Gianicolo detrás
  trastevere() {
    const m = new MB(46, 42, 's'); m.r('~', 27, 0, 7, 42).solid(27, 0, 7, 42).r('g', 26, 0, 1, 42).r('g', 34, 0, 1, 42); m.sea = 'tevere';
    m.hb('g', 26, 14, 9, 4).p('farola', 25, 13, 35, 13, 25, 18, 35, 18);
    for (let y = 1; y < 40; y += 5) if (y < 11 || y > 19) m.T('leaf', 24, y).T('leaf', 35, y);
    m.b('basilica', 5, 6, 9, 5, { mos: 1, door: 3, id: 'chiesa' }).r('g', 5, 11, 9, 1).b('fontana', 7, 15, 4, 2).b('palazzo', 0, 7, 5, 4, { n: 3, col: 'rosa' }).b('palazzo', 14, 7, 7, 4, { n: 2, col: 'ocra', awn: 'verm', txt: 'TRATTORIA', door: 3, id: 'trattoria' }).p('tavolo', 14, 12, 20, 12).p('farola', 4, 13, 13, 18).p('banco', 5, 19, 11, 19);
    m.r('.', 0, 0, 24, 6).F('pino leaf', 0, 0, 23, 6);
    m.b('bancarella', 15, 18, 4, 1, { awn: 'leaf' }).b('bancarella', 20, 18, 4, 1, { awn: 'verm', g: ['gold', 'red', 'rosa', 'leaf'] }).b('bancarella', 15, 22, 4, 1, { awn: 'blue', g: ['white', 'stone', 'rosa'] }).sign('mercato', 14, 20);
    m.b('palazzo', 0, 23, 6, 4, { n: 3, col: 'ocra', door: 2, txt: 'PENSIONE', id: 'pensione' }).b('palazzo', 6, 23, 6, 4, { n: 2, col: 'rosa', hiedra: 1, door: 2, id: 'casa' }).b('palazzo', 15, 25, 7, 4, { n: 2, col: 'crema', awn: 'leaf', txt: 'FARMACIA', door: 3, id: 'farmacia' }).p('maceta', 6, 27, 11, 27).p('vespa', 2, 28, 13, 26);
    m.r('l', 0, 31, 23, 11).r('=', 9, 30, 3, 9).r(',', 2, 32, 7, 6).r(',', 13, 32, 8, 6).T('pino', 0, 30, 0, 37, 11, 38).F('leaf pino', 0, 39, 24, 3).p('nasone', 13, 29);
    m.b('basilica', 37, 21, 8, 5, { torre: 7, izq: 1, col: 'crema', bocca: 5 }).look('bocca', 42, 25).r('g', 37, 26, 8, 1).b('tempio', 38, 33, 4, 1, { n: 4, fr: 1 }).r('l', 37, 34, 9, 8).p('colonna', 44, 33).T('cipres', 43, 36).F('leaf pino', 37, 38, 9, 4);
    m.b('palazzo', 40, 8, 6, 4, { n: 3, col: 'rosa' }).b('metro', 38, 11, 2, 1, { door: 1, txt: 'BUS', id: 'metro' }).r('s', 37, 12, 9, 9);
    m.b('metro', 22, 27, 2, 1, { door: 1, txt: 'TRENI', id: 'stazione' });
    return Object.assign(m, { npc: { verdura: [17, 19, 'down'], cameriere: [18, 11, 'down'], dottoressa: [19, 29, 'down'], carla: [9, 27, 'down'], gino: [12, 14, 'left'], ragazzo: [22, 30, 'left'], padre: [41, 27, 'up'], bimba2: [15, 15, 'down'] }, exits: [{ to: 'centro', x: [38, 42], y: [0, 0], tx: 2, ty: 29 }], arrive: [40, 4] });
  },
};

// ---------- fichas: nombre, gente (tema que enseña en A1 y en A2, y gramática) y retos ----------
const ZONAS = {
  colosseo: { name: 'Il Colosseo', es: 'Roma antigua · Coliseo y Foro', music: 'colosseo', floor: 'sampi', npcs: [
    { id: 'giulia', name: 'Giulia', look: 'giulia', t: ['saluti', 'ricordi'], hi: ['Ciao! Come va il viaggio?', '¡Hola! ¿Qué tal el viaje?'] },
    { id: 'nonna', name: 'Nonna Rosa', look: 'nonna', t: ['famiglia', 'casa'], hi: ['Vieni qui, che ti racconto della mia famiglia.', 'Ven aquí, que te hablo de mi familia.'] },
    { id: 'barista', name: 'Marco, il barista', look: 'barista', t: ['bar', 'ristorante'], hi: ['Buongiorno! Un caffè?', '¡Buenos días! ¿Un café?'] },
    { id: 'vigile', name: 'La vigile Bruni', look: 'vigile', t: ['citta', 'trasporti'], hi: ['Attenzione alle macchine!', '¡Cuidado con los coches!'] },
    { id: 'turista', name: 'Álex, turista', look: 'turista', drill: 'falsi', hi: ['Soy de Zaragoza y ayer pedí «burro» creyendo que era carne…', ''] },
    { id: 'bimbo', name: 'Tommaso', look: 'bimbo', drill: 'doppie', hi: ['Palla! Non «pala»: PAL-LA!', '¡Pelota! No «pala»: ¡PAL-LA!'] },
    { id: 'centurione', name: 'Tito il centurione', look: 'centurion', t: ['numeri', 'mercato'], boss: 1, hi: ['Ave! Una foto? Solo dieci euro!', '¡Ave! ¿Una foto? ¡Solo diez euros!'] }] },
  centro: { name: 'Il centro', es: 'Roma · Fontana de Trevi y Panteón', music: 'centro', floor: 'sampi', npcs: [
    { id: 'foto', name: 'Paolo, fotografo', look: 'foto', t: ['foto', 'ricordi'], hi: ['Guarda che luce! È perfetta.', '¡Mira qué luz! Es perfecta.'] },
    { id: 'gelataia', name: 'Chiara, gelataia', look: 'gelataia', t: ['gelato', 'ristorante'], hi: ['Cono o coppetta?', '¿Cucurucho o tarrina?'] },
    { id: 'signora', name: 'La signora Ferri', look: 'signora', t: ['vestiti', 'casa'], hi: ['Questo colore le sta benissimo!', '¡Ese color le sienta de maravilla!'] },
    { id: 'nonno', name: 'Il signor Aldo', look: 'nonno', t: ['tempo', 'salute'], hi: ['Vengo qui ogni mattina da quarant’anni.', 'Vengo aquí todas las mañanas desde hace cuarenta años.'] },
    { id: 'studentessa', name: 'Sofia', look: 'studente', t: ['scuola', 'carattere'], hi: ['Ho un esame domani, aiuto!', '¡Tengo un examen mañana, socorro!'] },
    { id: 'bimba', name: 'Emma', look: 'bimba', drill: 'articoli', hi: ['Lo zaino, gli zaini! Facile!', '¡La mochila, las mochilas! ¡Fácil!'] },
    { id: 'pasquino2', name: 'Pasquino', look: 'prete', boss: 1, hi: ['La statua parla… e io le presto la voce.', 'La estatua habla… y yo le presto la voz.'] }] },
  trastevere: { name: 'Trastevere', es: 'Roma · el barrio al otro lado del Tíber', music: 'trastevere', floor: 'sampi', npcs: [
    { id: 'verdura', name: 'Rita, fruttivendola', look: 'verdura', t: ['', 'mercato'], hi: ['Pesche dolcissime, signori! Assaggi!', '¡Melocotones dulcísimos, señores! ¡Pruebe!'] },
    { id: 'cameriere', name: 'Luca, cameriere', look: 'camerier', t: ['', 'ristorante'], hi: ['Avete prenotato?', '¿Tienen reserva?'] },
    { id: 'dottoressa', name: 'La dottoressa Neri', look: 'dottore', t: ['', 'salute'], hi: ['Come si sente oggi?', '¿Cómo se encuentra hoy?'] },
    { id: 'carla', name: 'La signora Carla', look: 'signora', t: ['', 'casa'], hi: ['Affitto una camera, le interessa?', 'Alquilo una habitación, ¿le interesa?'] },
    { id: 'gino', name: 'Nonno Gino', look: 'nonno', t: ['', 'ricordi'], hi: ['Io Lucia l’ho conosciuta, sai?', 'Yo conocí a Lucia, ¿sabes?'] },
    { id: 'ragazzo', name: 'Davide', look: 'ragazzo', t: ['', 'trasporti'], hi: ['Il treno è in ritardo. Che novità!', 'El tren llega tarde. ¡Qué novedad!'] },
    { id: 'bimba2', name: 'Viola', look: 'bimba', drill: 'prep', hi: ['Sono andata al fiume, sul ponte e nella piazza!', '¡He ido al río, al puente y a la plaza!'] },
    { id: 'padre', name: 'La Bocca della Verità', look: 'prete', t: ['', 'carattere'], boss: 1, hi: ['Metti la mano nella bocca di pietra… se hai coraggio.', 'Mete la mano en la boca de piedra… si te atreves.'] }] },
};
const ORDEN = ['colosseo', 'centro', 'trastevere'];
// Retos: quien gana recibe la pegatina de la maleta y la postal del lugar
const RETOS = {
  colosseo: { npc: 'centurione', look: 'centurion', name: 'Tito il centurione', hp: 7, lvls: [1], need: 'q_foto', intro: ['Vuoi il mio adesivo? Prima devi battermi con le parole!', '¿Quieres mi pegatina? ¡Antes tienes que ganarme con palabras!'], win: ['Bravissimo! Roma ti saluta.', '¡Bravísimo! Roma te saluda.'], sticker: 'COLOSSEO' },
  centro: { npc: 'pasquino2', look: 'prete', name: 'la voce di Pasquino', hp: 9, lvls: [1], need: 'q_moneta', intro: ['Da cinquecento anni Pasquino dice quello che pensa. E tu, sai rispondere?', 'Pasquino lleva quinientos años diciendo lo que piensa. Y tú, ¿sabes contestar?'], win: ['Hai la lingua lunga come Pasquino!', '¡Tienes la lengua tan larga como Pasquino!'], sticker: 'TREVI' },
  trastevere: { npc: 'padre', look: 'prete', name: 'la Bocca della Verità', hp: 11, lvls: [2], need: 'q_pranzo', intro: ['Chi dice bugie perde la mano. Tu di’ solo parole vere!', 'Quien miente pierde la mano. ¡Tú di solo palabras verdaderas!'], win: ['La bocca non ti ha morso: hai detto la verità.', 'La boca no te ha mordido: has dicho la verdad.'], sticker: 'TRASTEVERE' },
};
const CARTELES = {
  colosseo: ['Anfiteatro Flavio, detto Colosseo. Aperto nell’anno 80.', 'Anfiteatro Flavio, llamado Coliseo. Inaugurado en el año 80.'],
  arco: ['Arco di Costantino, anno 315. Ricorda una vittoria dell’imperatore.', 'Arco de Constantino, año 315. Recuerda una victoria del emperador.'],
  foro: ['Foro Romano. Qui batteva il cuore della città antica.', 'Foro Romano. Aquí latía el corazón de la ciudad antigua.'],
  parco: ['Parco. Attenti ai gatti: rubano le parole!', 'Parque. Cuidado con los gatos: ¡roban palabras!'],
  trevi: ['Fontana di Trevi, 1762. Chi lancia una moneta torna a Roma.', 'Fontana de Trevi, 1762. Quien lanza una moneda vuelve a Roma.'],
  pantheon: ['Pantheon, circa 125 d.C. La luce entra da un buco nella cupola.', 'Panteón, hacia el año 125. La luz entra por un agujero de la cúpula.'],
  pasquino: ['Pasquino, la statua parlante. La gente lascia qui versi di protesta.', 'Pasquino, la estatua parlante. La gente deja aquí versos de protesta.'],
  villa: ['Giardino pubblico. Vietato dare da mangiare ai piccioni.', 'Jardín público. Prohibido dar de comer a las palomas.'],
  mercato: ['Mercato rionale. Tutti i giorni, tranne la domenica.', 'Mercado del barrio. Todos los días, menos el domingo.'],
  bocca: ['La Bocca della Verità. Dicono che morde i bugiardi.', 'La Boca de la Verdad. Dicen que muerde a los mentirosos.'],
};
const MAPS = {}, armarMapa = id => { const l = PLANTAS[id](), z = ZONAS[id]; MAPS[id] = { id, tiles: l.til.map(r => r.join('')), gnd: l.gnd, trees: l.trees, props: l.props, bld: l.bld, sea: l.sea, doors: l.doors, signs: l.signs, exits: l.exits, arrive: l.arrive, npcs: z.npcs.map(n => ({ ...n, x: l.npc[n.id][0], y: l.npc[n.id][1], dir: l.npc[n.id][2] })) }; };
ORDEN.forEach(armarMapa);
// Ciudades: sus zonas, el nivel con el que se entra directamente y la estación (zona, casilla de llegada)
const CIUDADES = { roma: { name: 'Roma', st: 'Roma Trastevere', lvl: 2, zonas: ['colosseo', 'centro', 'trastevere'], llega: ['trastevere', 23, 28] } }, cityOf = id => Object.keys(CIUDADES).find(c => CIUDADES[c].zonas.includes(id));

// Italia: lo que hay y lo que vendrá (longitud, latitud)
const ITALIA = [['roma', 'Roma', 'Roma', 12.5, 41.9, 1], ['firenze', 'Firenze', 'Florencia', 11.25, 43.77, 1], ['venezia', 'Venezia', 'Venecia', 12.33, 45.44, 1], ['milano', 'Milano', 'Milán', 9.19, 45.46], ['napoli', 'Napoli', 'Nápoles', 14.25, 40.85], ['palermo', 'Palermo', 'Palermo', 13.36, 38.12]];
