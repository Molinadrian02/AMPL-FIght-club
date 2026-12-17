'use strict';
// ============================================================
//  ROSTER — the 14 fighters of AMPL FIGHT CLUB in one place: who they are (CH), their specials (SPECIALS), the
//  objects those specials throw (ROSTER_PROJ, hooked into Proj in fight.js) and their supers (SUPERS).
//  Attacks come from Ataques.ods / docs/roster2-prompts.md. The fighters are drawn with their sprites
//  (assets/fighters); the thrown objects and the super props are code-drawn until sheet F exists (TODO.md).
// ============================================================

// ---------- the cast (the look below is only the code-drawn fallback when a sprite is missing) ----------
const ROSTER_CAST = [
  // id, name, colour, fallback look
  ['borja', 'BORJA', '#e8383a', { hair: '#5a3a22', hairStyle: 'curlyTop', beard: 'trim', beardCol: '#5a3a22', top: 'tee', shirt: '#d82a32', bottom: 'shorts', pants: '#18181c', shoe: 'sneaker', shoes: '#f2f2ee' }],
  ['jaime', 'JAIME', '#8a9a4a', { hair: '#3a2a1e', hairStyle: 'short', beard: 'light', beardCol: '#3a2a1e', top: 'tee', shirt: '#f4f4f0', bottom: 'pants', pants: '#6a7a3a', shoe: 'sneaker', shoes: '#f2f2ee' }],
  ['mario', 'MARIO', '#4fb3ff', { hair: '#1a1411', hairStyle: 'buzz', beard: 'trim', beardCol: '#1a1411', acc: ['glasses'], glasses: 'round', glassesCol: '#241c1a', top: 'hoodie', shirt: '#1e2848', bottom: 'shorts', pants: '#1e2848', shoe: 'sneaker', shoes: '#f2f2ee' }],
  ['beatriz', 'BEATRIZ', '#a05ad0', { fem: true, hair: '#d8401e', hairStyle: 'curlyLong', acc: ['glasses'], glasses: 'round', glassesCol: '#241c1a', top: 'tee', shirt: '#7a3aa8', bottom: 'pants', fit: 'baggy', pants: '#18181c', shoe: 'sneaker', shoes: '#f2f2ee', b: FEM }],
  ['arsany', 'ARSANY', '#e85a4a', { skin: '#c48a5c', hair: '#1a1411', hairStyle: 'short', beard: 'trim', beardCol: '#1a1411', top: 'tee', shirt: '#c8262e', bottom: 'pants', jeans: true, pants: '#4a74b0', shoe: 'sneaker', shoes: '#f2f2ee' }],
  ['mido', 'MIDO', '#3a5ac8', { skin: '#c99064', hair: '#2a1c12', hairStyle: 'messy', beard: 'trim', beardCol: '#2a1c12', top: 'tee', shirt: '#1e3a8a', vstripes: '#a01e3a', bottom: 'pants', pants: '#141418', shoe: 'sneaker', shoes: '#f2f2ee', b: { s: 1.3, sw: 16, hw: 13, uw: 7, fw: 6, tw: 8 } }],
  ['arturo', 'ARTURO', '#3a8a5a', { skin: '#a06a44', hair: '#141010', hairStyle: 'curlyTop', beard: 'trim', beardCol: '#141010', top: 'tee', shirt: '#2a5a3a', bottom: 'pants', jeans: true, pants: '#2a3a5a', shoe: 'sneaker', shoes: '#f2f2ee' }],
  ['al', 'ALEJANDRO', '#c8c8d8', { hair: '#5a3a22', hairStyle: 'messy', beard: 'light', beardCol: '#5a3a22', top: 'openShirt', jacket: '#18181c', shirt: '#202024', bottom: 'pants', jeans: true, pants: '#4a74b0', shoe: 'dress', shoes: '#141416' }],
  // [OLD DESIGN] until 2026-12-17: ['max', 'MAX', '#e83a2a', { hair: '#6a4a2a', hairStyle: 'quiff', beard: 'trim', beardCol: '#6a4a2a', top: 'hoodie', shirt: '#c8202a', bottom: 'pants', pants: '#c8b48a', shoe: 'dress', shoes: '#6a4422', b: { s: 1.26, sw: 16, hw: 13, uw: 7, fw: 6, tw: 8 } }],
  ['max', 'MAX', '#e83a2a', { hair: '#3a2a1e', hairStyle: 'buzz', beard: 'full', beardCol: '#3a2a1e', acc: ['glasses'], glasses: 'round', glassesCol: '#b8bcc4', top: 'tee', shirt: '#22263a', bottom: 'pants', pants: '#7aa4d4', shoe: 'sneaker', shoes: '#262c44', b: { s: 1.26, sw: 16, hw: 13, uw: 7, fw: 6, tw: 8 } }],
  ['nando', 'NANDO', '#8a8aa0', { hair: '#a0a0a8', hairStyle: 'sidePart', beard: 'trim', beardCol: '#a0a0a8', top: 'suit', jacket: '#1e2438', shirt: '#f4f4f0', necktie: '#8a1e2a', bottom: 'pants', fit: 'slim', crease: true, pants: '#1e2438', shoe: 'dress', shoes: '#6a4422' }],
  ['esther', 'ESTHER', '#ff7ab0', { fem: true, hair: '#5a3a22', hair2: '#c8925a', hairStyle: 'curlyLong', top: 'openShirt', jacket: '#18181c', shirt: '#f4f4f0', bottom: 'pants', fit: 'slim', pants: '#18181c', shoe: 'sneaker', shoes: '#ff8ab8', b: FEM }],
  ['abdulla', 'ABDULLA', '#d8b040', { skin: '#a06a44', hair: '#141010', hairStyle: 'short', beard: 'trim', beardCol: '#141010', top: 'suit', jacket: '#18181c', shirt: '#f4f4f0', bottom: 'pants', fit: 'slim', pants: '#18181c', shoe: 'dress', shoes: '#141416' }],
  ['dani', 'DANI', '#c8864a', { hair: '#3a2416', hairStyle: 'messy', fringe: 2, top: 'openShirt', jacket: '#a8743a', shirt: '#f4f4f0', bottom: 'pants', jeans: true, pants: '#2a3a6a', shoe: 'dress', shoes: '#6a4422' }],
  ['adri', 'ADRI', '#ff8ac8', { hair: '#3a2416', hairStyle: 'short', top: 'tee', shirt: '#f08ab8', bottom: 'pants', jeans: true, pants: '#4a74b0', shoe: 'sneaker', shoes: '#f2f2ee' }],
];
ROSTER_CAST.forEach(([id, name, color, look], i) => {
  CH[id] = mkChar(HDB(Object.assign({ id, name, color, seed: 11 + i * 10, skin: '#e2b08c', b: { sw: 14.5, hw: 12, uw: 6, fw: 5, tw: 7 } }, look)));
  CH[id].fighter = true;
});

// ---------- specials: special (△, or ↓↘→ + □) and special2 (↓ + △, or ↓↙← + □) ----------
// pop = text shown when it comes out; spawn = the object it throws (ROSTER_PROJ below); ai: [min, max] distance at
// which the CPU uses it. Frame data fields (s startup, a active, r recovery, dmg, hs/bs hit/block stun, box…) as in fight.js
const spThrow = (pop, type, cd = 60, ai) => Object.assign({ anim: 'throw', pop, s: 11, a: 0, r: 22, spawn: { at: 11, type }, cd, snd: 'throw' }, ai ? { ai } : {});
const spDash = (pop) => ({ anim: 'cross', pop, s: 8, a: 14, r: 16, dash: 5.4, dmg: 9, hs: 24, bs: 12, push: 3, box: [4, -52, 28, 14], lvl: 'mid', snd: 'hitM', stop: 9, cd: 70, meter: 8, ai: [30, 90] });
const spKnee = (pop) => ({ anim: 'knee', pop, fly: [4.6, -3.8], s: 5, a: 60, r: 0, air: 1, dmg: 9, hs: 20, bs: 12, push: 3, box: [2, -56, 26, 28], lvl: 'mid', kd: 1, snd: 'hitH', stop: 9, cd: 70, meter: 8, ai: [50, 120] });
const spWarp = (pop) => ({ anim: 'glitchTP', pop, s: 6, a: 10, r: 14, teleport: 1, cd: 90, ai: [60, 220] });
const FAR = [70, 240];
Object.assign(SPECIALS, {
  jaime: { special: spThrow('¡VPN!', 'vpn'), special2: spWarp('¡CAMBIO DE SERVIDOR!') },
  borja: { special: spThrow('¡REMATE!', 'spike'), special2: spKnee('¡BLOQUEO!') },
  mario: { special: spThrow('¡BARROTES!', 'bars', 90), special2: spDash('¡DIRECTO!') },
  beatriz: { special: spThrow('¡MÓVIL!', 'phone'), special2: spThrow('¡LLAMADA PERDIDA!', 'phoneLob', 70, FAR) },
  arsany: { special: spThrow('¡CAFÉ!', 'coffee', 50), special2: spThrow('¡CAFÉ PARA LLEVAR!', 'coffeeLob', 70, FAR) },
  mido: { special: spThrow('¡CHURROS!', 'churro'), special2: spThrow('¡PORRAS!', 'porra', 70, FAR) },
  arturo: { special: spThrow('¡PIU PIU!', 'laser'), special2: spThrow('¡RÁFAGA BAJA!', 'laserLow', 70, FAR) },
  al: { special: spThrow('¡CLAUDE CODE!', 'clawd', 80), special2: spThrow('¡CLAUDE SALTA!', 'clawdJump', 80, FAR) },
  max: { special: spThrow('¡SMASH!', 'smash'), special2: spThrow('¡SAQUE!', 'tennis', 50, FAR) },
  nando: { special: spThrow('¡CIGÜEÑA!', 'nappy', 90), special2: spThrow('¡PAÑALAZO!', 'nappyThrow', 70, FAR) },
  esther: { special: spThrow('¡FACTURA!', 'invoice'), special2: spThrow('¡IVA INCLUIDO!', 'invoiceDrop', 90, FAR) },
  abdulla: { special: spThrow('¡DRON!', 'drone', 80), special2: spThrow('¡BOMBARDEO!', 'droneDrop', 90, FAR) },
  dani: { special: spThrow('¡HERRAMIENTA!', 'tool'), special2: spThrow('¡LLAVE INGLESA!', 'toolLob', 70, FAR) },
  adri: { special: spThrow('¡COCHE TELEDIRIGIDO!', 'rccar', 80), special2: spThrow('¡TURBO!', 'rccarJump', 80, FAR) },
});

// ---------- the thrown objects ----------
// m (motion): straight | ground (along the floor, block it crouching) | arc (thrown up, gone on the floor) |
// lob (drops on the opponent, block it standing) | drop (falls from the sky onto the opponent) | down (smashed
// downward, bounces at the shins). boom: explodes when it hits. draw(g, P, p): P = pen around its centre, facing its way
BALLS.volley = { paint: p => { const a = p.map(Math.abs), i = a.indexOf(Math.max(...a)), s = [...a].sort((x, y) => y - x); return s[0] - s[1] < .05 ? [70, 64, 80] : [[244, 200, 40], [40, 96, 200], [246, 246, 240]][i]; }, gloss: .4 };
const TOOLS = ['wrench', 'hammer', 'screwdriver'];
const ROSTER_PROJ = {
  vpn: { obj: 'shield', m: 'straight', vx: 4.2, y: -48, w: 16, h: 16, dmg: 8, draw(g, P, p) { // green shield with a padlock
    P.po([[-7, -8], [7, -8], [7, 1], [0, 8], [-7, 1]], '#30c060'); P.r(-6, -7, 12, 2, '#70f090');
    P.o(-3, -2, 6, 5, '#f4d040'); P.r(-2, -5, 1, 3, '#d8d8e0'); P.r(1, -5, 1, 3, '#d8d8e0'); P.r(-2, -6, 4, 1, '#d8d8e0');
  } },
  spike: { m: 'down', vx: 4.6, vy: 2.4, y: -82, w: 12, h: 12, dmg: 8, draw(g, P, p) { drawBall(g, 'volley', 0, 0, 12, p.ang); } },
  bars: { m: 'ground', vx: 3.4, w: 16, h: 22, dmg: 10, kd: 1, draw(g, P, p) { // steel bars rising out of the floor
    const k = Math.min(1, p.t / 8);
    for (const x of [-6, 0, 6]) { const h = Math.round((16 + (x === 0 ? 4 : 0)) * k); P.o(x - 1, 11 - h, 3, h, '#9aa0ac'); P.r(x - 1, 11 - h, 1, h, '#e0e4ec'); }
    P.o(-8, 7, 17, 3, '#6a707c');
  } },
  phone: { obj: 'flipphone', m: 'straight', vx: 4.6, y: -48, w: 10, h: 10, dmg: 8, spin: .35, draw(g, P, p) { flipPhone(P); } },
  phoneLob: { obj: 'flipphone', m: 'lob', w: 10, h: 10, dmg: 9, spin: .3, draw(g, P, p) { flipPhone(P); } },
  coffee: { m: 'straight', vx: 3.2, y: -54, w: 22, h: 14, dmg: 9, life: 34, draw(g, P, p) { // a splash of hot coffee
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + p.t * .2, r = 2 + (i % 4) * 2 + p.t * .08; P.c(Math.cos(a) * r, Math.sin(a) * r * .7, 4 - (i % 2), i % 3 ? '#6a3a1a' : '#a8683a'); }
    if (p.t % 6 < 3) P.r(-4, -10 - (p.t % 6), 1, 3, '#e8e8e8');
  } },
  coffeeLob: { obj: 'cup', m: 'lob', w: 10, h: 12, dmg: 9, draw(g, P, p) { // takeaway cup
    P.po([[-4, -6], [4, -6], [3, 6], [-3, 6]], '#f4f0e6'); P.r(-4, -1, 8, 3, '#a8683a'); P.o(-5, -8, 10, 2, '#3a2a1e');
  } },
  churro: { obj: 'churro', m: 'straight', vx: 4.4, y: -46, w: 18, h: 6, dmg: 7, spin: .3, draw(g, P, p) { // a sugared churro, spinning
    const a = p.ang, dx = Math.cos(a) * 8, dy = Math.sin(a) * 8;
    P.l(-dx, -dy, dx, dy, 6, OUTL); P.l(-dx, -dy, dx, dy, 4, '#d8902a'); P.l(-dx * .8, -dy * .8 - 1, dx * .8, dy * .8 - 1, 1, '#f8d890');
  } },
  porra: { obj: 'porra', m: 'arc', vx: 3.4, vy: -3.6, w: 16, h: 8, dmg: 8, spin: .25, draw(g, P, p) { // a thick porra
    const a = p.ang, dx = Math.cos(a) * 9, dy = Math.sin(a) * 9;
    P.l(-dx, -dy, dx, dy, 8, OUTL); P.l(-dx, -dy, dx, dy, 6, '#c87a22'); P.l(-dx * .7, -dy * .7 - 1, dx * .7, dy * .7 - 1, 1, '#f0c070');
  } },
  laser: { m: 'straight', vx: 7.5, y: -44, w: 22, h: 4, dmg: 7, draw(g, P, p) { laserBolt(P); } },
  laserLow: { m: 'ground', vx: 7.5, w: 22, h: 6, dmg: 7, draw(g, P, p) { laserBolt(P); } },
  clawd: { m: 'ground', vx: 2.6, w: 18, h: 14, dmg: 9, life: 220, draw(g, P, p) { clawd(P, p.t); } },
  clawdJump: { m: 'lob', w: 18, h: 14, dmg: 10, kd: 1, draw(g, P, p) { clawd(P, p.t); } },
  smash: null, tennis: null, // Max: the tennis balls already in fight.js
  nappy: { obj: 'nappy', m: 'drop', w: 14, h: 12, dmg: 10, stork: 1, draw(g, P, p) { nappy(P); } },
  nappyThrow: { obj: 'nappy', m: 'arc', vx: 3.6, vy: -3.4, w: 14, h: 12, dmg: 8, spin: .2, draw(g, P, p) { nappy(P); } },
  invoice: { obj: 'invoice', m: 'straight', vx: 2.8, y: -50, w: 14, h: 14, dmg: 6, hits: 2, wobble: 1, draw(g, P, p) { invoice(P, p.t); } },
  invoiceDrop: { obj: 'invoice', m: 'drop', w: 14, h: 14, dmg: 9, draw(g, P, p) { invoice(P, p.t); } },
  drone: { obj: 'minidrone', m: 'straight', vx: 3.2, y: -54, w: 22, h: 10, dmg: 6, hits: 2, life: 160, draw(g, P, p) { drone(P, p.t); } },
  droneDrop: { m: 'drop', w: 8, h: 10, dmg: 10, kd: 1, boom: 1, draw(g, P, p) { // a small bomb, the drone above
    P.c(0, 0, 9, OUTL); P.c(0, 0, 7, '#3a3a44'); P.r(-1, -6, 2, 2, '#9aa0ac'); if (p.t % 6 < 3) P.r(0, -8, 1, 1, '#ffd040');
  } },
  tool: { obj: 'tool', m: 'arc', vx: 3.8, vy: -3.2, w: 16, h: 10, dmg: 8, spin: .35, draw(g, P, p) { tool(g, P, p); } },
  toolLob: { obj: 'tool', m: 'lob', w: 16, h: 10, dmg: 9, spin: .3, draw(g, P, p) { tool(g, P, p); } },
  rccar: { obj: 'rccar', m: 'ground', vx: 4.8, w: 20, h: 10, dmg: 10, kd: 1, boom: 1, life: 200, draw(g, P, p) { rcCar(P, p.t); } },
  rccarJump: { obj: 'rccar', m: 'lob', w: 20, h: 10, dmg: 11, kd: 1, boom: 1, draw(g, P, p) { rcCar(P, p.t); } },
};
function flipPhone(P) { P.o(-3, -6, 6, 12, '#3a3a48'); P.r(-2, -5, 4, 4, '#8ad0ff'); P.r(-3, 0, 6, 1, '#1a1a22'); for (let y = 2; y < 5; y += 2) P.r(-2, y, 4, 1, '#9aa0ac'); }
function laserBolt(P) { P.r(-11, -2, 22, 4, '#ff3030'); P.r(-9, -1, 18, 2, '#ffd0d0'); P.r(-14, -1, 3, 2, '#a01818'); }
function clawd(P, t) { // a small orange pixel creature on little legs
  const step = (t >> 3) % 2;
  P.o(-8, -7, 16, 10, '#d87a54'); P.r(-8, -7, 16, 2, '#f0a07a');
  P.r(-5, -4, 2, 3, OUTL); P.r(3, -4, 2, 3, OUTL); P.o(-11, -3, 3, 3, '#d87a54'); P.o(8, -3, 3, 3, '#d87a54');
  for (const [x, k] of [[-6, 0], [-2, 1], [2, 0], [6, 1]]) P.r(x, 3, 1, k === step ? 4 : 3, '#b05a3a');
}
function nappy(P) { P.po([[-7, -5], [7, -5], [5, 4], [0, 6], [-5, 4]], '#f4f4ee'); P.r(-7, -5, 14, 2, '#c8e0f0'); P.c(-1, 1, 4, '#8a6a2a'); P.c(2, 2, 3, '#6a4a1a'); }
function invoice(P, t) { // a sheet of paper with lines and the € total
  const w = Math.round(Math.sin(t * .25) * 2);
  P.po([[-6, -7 + w], [6, -7 - w], [6, 7 - w], [-6, 7 + w]], '#ffffff'); for (let y = -4; y < 3; y += 2) P.r(-4, y, 8, 1, '#a0a8b8');
  P.r(-4, 4, 3, 1, '#20a050'); P.r(1, 4, 3, 1, '#c81e2a');
}
function drone(P, t) {
  P.o(-5, -2, 10, 5, '#2a2a34'); P.r(-1, 3, 2, 2, '#ff3030');
  for (const x of [-10, 6]) { P.r(x, -4, 4, 1, (t >> 1) % 2 ? '#c8ccd6' : '#6a707c'); P.r(x + 1, -3, 2, 2, '#3a3a44'); }
  if (t % 30 < 4) P.r(6, 1, 8, 1, '#ff6060');
}
function tool(g, P, p) {
  const kind = p.tool || (p.tool = pick(TOOLS)), a = p.ang;
  g.rotate(a);
  if (kind === 'wrench') { P.o(-8, -1, 13, 3, '#9aa0ac'); P.c(6, 0, 7, '#9aa0ac'); P.c(8, 0, 3, OUTL); P.c(-8, 0, 5, '#9aa0ac'); }
  if (kind === 'hammer') { P.o(-8, -1, 13, 3, '#8a5a30'); P.o(4, -4, 5, 9, '#6a707c'); }
  if (kind === 'screwdriver') { P.o(-8, -2, 7, 4, '#e8c020'); P.o(-1, -1, 10, 2, '#c8ccd6'); }
}
function rcCar(P, t) {
  P.o(-10, -3, 20, 6, '#2a6ae8'); P.r(-9, -3, 18, 1, '#6aa0ff'); P.o(-4, -7, 9, 4, '#9fd8f8'); P.r(-9, -9, 1, 6, '#3a3a44');
  for (const x of [-6, 6]) { P.c(x, 4, 6, OUTL); P.c(x, 4, 4, '#1a1a1e'); }
  if (t % 8 < 4) P.r(-12, 0, 2, 2, '#ffd040');
}
// Proj hooks (fight.js): set the object up, move it, draw it
function rosterProjInit(pr, owner) {
  const d = ROSTER_PROJ[pr.type]; if (!d) return;
  const f = owner.facing, s = owner.s, o = owner.opp;
  Object.assign(pr, { dmg: d.dmg, hs: 20, w: d.w, h: d.h, kd: d.kd || 0, hits: d.hits || 1, boom: d.boom, spinV: (d.spin || 0) * f });
  if (d.life) pr.life = d.life;
  if (d.m === 'straight') { pr.vx = f * d.vx; pr.y = d.y * s; }
  if (d.m === 'ground') { pr.x = owner.x + f * 22 * s; pr.vx = f * d.vx; pr.y = -d.h / 2; pr.low = true; }
  if (d.m === 'arc') { pr.vx = f * d.vx; pr.vy = d.vy; pr.g = .17; pr.y = -52 * s; }
  if (d.m === 'down') { pr.vx = f * d.vx; pr.vy = d.vy; pr.g = .06; pr.y = d.y * s; }
  if (d.m === 'lob') { // like Peño's old ¡VASELINA!: lands on the opponent
    const T = 2 * 6.2 / .2, tx = o ? o.x : pr.x + f * 150;
    pr.x = owner.x + f * 22 * s; pr.y = -40 * s; pr.vy = -6.2; pr.g = .2; pr.vx = f * clamp(f * (tx - pr.x) / T, 1, 5); pr.high = true;
  }
  if (d.m === 'drop') { pr.x = o ? o.x + (o.vx || 0) * 24 : pr.x + f * 120; pr.y = -230; pr.vx = 0; pr.vy = 1; pr.g = .2; pr.high = true; pr.noClash = true; pr.stork = d.stork; }
  pr.m = d.m;
}
function rosterProjUpdate(pr, F) {
  if (!ROSTER_PROJ[pr.type]) return;
  pr.ang += pr.spinV || 0;
  if (ROSTER_PROJ[pr.type].wobble) pr.y += Math.sin(pr.t * .2) * .6;
  if (pr.m === 'down' && pr.y >= -5 && pr.vy > 0) { if (pr.bounced) pr.dead = true; else { pr.bounced = true; pr.low = true; pr.y = -5; pr.vy = -2.2; pr.g = .06; sfx('land'); } }
  if ((pr.m === 'arc' || pr.m === 'lob' || pr.m === 'drop') && pr.y >= -pr.h / 2 && pr.vy > 0) {
    pr.dead = true; F.dust(pr.x, 4); sfx('land'); if (pr.boom) F.boom(pr.x, -8);
  }
}
function rosterProjHit(pr, F) { if (pr.boom) F.boom(pr.x, pr.y); }
function rosterProjDraw(pr, g, sx, sy) {
  const d = ROSTER_PROJ[pr.type]; if (!d) return;
  const dir = Math.sign(pr.vx) || pr.owner.facing;
  objShadow(g, sx, pr.y, pr.w * .8);
  const st = pr.stork && pr.y < -150 && objFrame('obj_stork');
  if (st) drawSprEx(g, st, sx, sy - 12, dir); // the stork carries the nappy in (objects atlas)
  else if (pr.stork && pr.y < -150) { // the stork carries the nappy in
    const x = sx, y = sy - 10;
    g.fillStyle = OUTL; g.fillRect(x - 9, y - 6, 18, 6); g.fillStyle = '#ffffff'; g.fillRect(x - 8, y - 5, 16, 4);
    g.fillStyle = '#1a1a1a'; g.fillRect(x - 12 + ((pr.t >> 2) % 2) * 2, y - 8, 6, 2); g.fillRect(x + 6, y - 8, 6, 2); g.fillStyle = '#f08030'; g.fillRect(x + 8, y - 3, 6, 1);
  }
  // the drawing from the objects atlas (sheet P1 / I1) when it exists, else the code drawing below
  const on = d.obj === 'tool' ? (pr.tool || (pr.tool = pick(TOOLS))) : d.obj, fr = on && objFrame('obj_' + on);
  if (fr) { drawSprEx(g, fr, sx, sy, dir, { rot: pr.ang + (d.wobble ? Math.sin(pr.t * .25) * .25 : 0) }); return; }
  g.save(); g.translate(sx, sy); d.draw(g, pen(g, dir), pr); g.restore();
}

// ============================================================
//  SUPERS (S = SuperScene, a = attacker, v = victim, d = direction toward the victim). Every one is a stand-in
//  until the fighter's sheet F exists: the props are code-drawn (PROP_DRAW below) and the poses fall back to
//  fight poses ('super_1|victory_2' = super_1 when drawn, else victory_2).
// ============================================================
// something rolls / runs / drives in from behind the attacker and runs the victim over
function* superRunOver(S, a, v, d, o) {
  S.set(a, { pose: 'super_1|victory_2' }); S.say(a.x, -100, o.say, o.col);
  const [lo, hi] = S.bounds(), p = S.prop({ kind: o.kind, x: d > 0 ? lo - 120 : hi + 120, layer: 'back' });
  if (o.frames) p.update = q => { q.kind = o.frames[(q.t >> 3) % o.frames.length]; };
  const crew = o.crew && frameOf(a, 'prop_' + o.kind); // drawn with him at the wheel: he leaves, then drives in
  if (crew) { yield* S.wait(30); S.poof(a.x); S.set(a, { hidden: true }); }
  if (o.rise) { p.y = 90; sfx('shock'); for (let i = 0; i < 40; i++) { p.y = 90 * (1 - easeOut(i / 40)); shake(2, 4); if (i % 4 === 0) S.F.dust(p.x + rnd(-30, 30), 3); yield; } }
  yield* S.wait(o.pause || 20); sfx('dash');
  let hit = false;
  for (let i = 0; i < 240; i++) {
    p.x += d * Math.min(o.speed || 8, 2 + i * .4);
    if (i % 3 === 0) S.F.dust(p.x - d * 20, 1);
    if (o.speed > 9 && i % 2 === 0) S.emit('speed', p.x - d * 60, rnd(-40, -8), -d * 6, 0, 8);
    if (!hit && d * (p.x - v.x) > -(o.reach || 24)) { hit = true; S.boom(v.x, -34, true); S.finish(d * 9, -9.5); }
    if (hit && (p.x < lo - 200 || p.x > hi + 200)) break;
    yield;
  }
  p.dead = true; yield* S.wait(10); if (crew) S.poof(a.x); a.ov = null;
}
// something falls from the sky on the victim
function* superDrop(S, a, v, d, o) {
  S.set(a, { pose: 'super_1|special_3' }); S.say(a.x, -100, o.say, o.col); yield* S.wait(30);
  const held = o.held && frameOf(a, 'super_1'); // sheet F draws it over his head: he throws it instead
  let p;
  if (held) { // a lob from his hands onto the victim's head
    const T = 34, top = held.top.y + 24;
    S.set(a, { pose: 'victory_2|special_2' });
    p = S.prop({ kind: o.kind, x: a.x + d * 6, y: top, vx: (v.x - a.x - d * 6) / T, vy: (-70 - top) / T - .45 * T / 2, g: .45 });
  } else p = S.prop({ kind: o.kind, x: v.x, y: -300, g: .45 });
  sfx('whoosh');
  yield* S.until(() => p.y >= -70 && p.vy > 0, 120);
  p.vx = 0;
  S.boom(v.x, -40, true); shake(12, 26); flash(3, '#ffffff');
  S.finish(d * 3, -7);
  p.update = q => { if (q.y >= 0) { q.y = 0; q.vy = 0; q.g = 0; } };
  yield* S.wait(50);
  for (let i = 1; i <= 16; i++) { p.alpha = 1 - i / 16; yield; }
  p.dead = true; a.ov = null;
}

const SUPER_NAMES = {}; // id -> the super's name (the cut-in shows it)
function addSuper(id, name, run) { SUPERS[id] = { name, run }; SUPER_NAMES[id] = name; }

// Jaime: a Docker container falls from the sky
addSuper('jaime', '¡DOCKER!', (S, a, v, d) => superDrop(S, a, v, d, { kind: 'container', say: 'docker run --rm', col: '#40a0ff' }));
// Borja: his office chair rolls in from behind and takes the opponent away
addSuper('borja', '¡SILLAZO!', (S, a, v, d) => superRunOver(S, a, v, d, { kind: 'chair', say: '¡SILLA!', speed: 9 }));
// Mario: opens a laptop and fires cryptocoins
addSuper('mario', '¡CRIPTOLLUVIA!', function* (S, a, v, d) {
  const lap = S.prop({ kind: 'laptop', x: a.x + d * 16, y: -2, hidden: !!frameOf(a, 'super_1') }); // in his hands in sheet F
  S.set(a, { pose: 'super_1|crouch' }); S.say(a.x, -90, 'TO THE MOON', '#f4c020'); yield* S.wait(40);
  S.set(a, { pose: 'super_2|special_3' });
  let hits = 0; const N = 14, T = 22;
  for (let i = 0; i < N; i++) {
    const x0 = lap.hidden ? a.x + d * 24 : lap.x, y0 = lap.hidden ? -50 : -20, tx = v.x + rnd(-6, 6), ty = S.chest(v) + rnd(-16, 16);
    const c = S.prop({ kind: 'coin', x: x0, y: y0, vx: (tx - x0) / T, vy: (ty - y0) / T });
    c.update = q => { if (q.t < T) return; q.dead = true; hits++; S.F.spark(q.x, q.y, 'hit'); sfx('hitL'); if (hits === 1) S.set(v, { pose: 'hit|idle_1', jitter: 1 }); };
    sfx('blip', 700 + i * 30); yield* S.wait(4);
  }
  yield* S.until(() => hits >= N, 60);
  S.boom(v.x, S.chest(v), true); S.finish(d * 7, -8);
  yield* S.wait(30); lap.dead = true; a.ov = null;
});
// Beatriz: a carnivorous plant comes out of a green pipe and bites
addSuper('beatriz', '¡PLANTA CARNÍVORA!', function* (S, a, v, d) {
  yield* S.spread(90);
  S.set(a, { pose: 'super_1|victory_2' });
  const pipe = S.prop({ kind: 'pipe', x: v.x - d * 34, y: 60 }); sfx('shock');
  for (let i = 0; i < 30; i++) { pipe.y = 60 * (1 - easeOut(i / 30)); yield; }
  pipe.open = 0; for (let i = 0; i < 20; i++) { pipe.plant = i / 20; yield; }
  for (let i = 0; i < 3; i++) { pipe.open = 1; yield* S.wait(10); pipe.open = 0; sfx('hitL'); yield* S.wait(6); }
  pipe.lunge = 1; S.boom(v.x, -50, true); S.finish(d * 8, -9);
  S.set(a, { pose: 'super_2|victory_2' }); yield* S.wait(40); for (let i = 0; i < 30; i++) { pipe.y = 60 * easeIn(i / 30); yield; }
  pipe.dead = true; a.ov = null;
});
// Arsany: the Sphinx rises out of the ground and runs the opponent over
// [OLD SUPER: ESFINGE] until 2026-12-17 (sheet in images/sprites/arsany/old/sheet_F_sphinx.png):
// addSuper('arsany', '¡ESFINGE!', (S, a, v, d) => superRunOver(S, a, v, d, { kind: 'sphinx', say: '¡DESDE EGIPTO!', rise: true, speed: 7, reach: 40, col: '#f0c060' }));
// Arsany: struck by lightning, he turns into a winged pharaoh with Thor's axe (ALL FATHERS), takes off and dives onto
// the opponent, bringing a bolt down on him (sheet F: super_1 concentrating, super_2 pharaoh with wings spread and the
// axe raised, super_3 diving axe first, super_4 landed with the axe on his shoulder; bolts are code-drawn: PROP_DRAW.bolt)
addSuper('arsany', '¡FARAÓN!', function* (S, a, v, d) {
  S.set(a, { pose: 'super_1|victory_2', jitter: 1 }); S.say(a.x, -100, '¡PODER DE RA!', '#f0c060');
  for (let i = 0; i < 36; i++) { if (i % 9 === 0) { sfx('hitL'); shake(2, 4); } yield; }
  const bolt = (x, life = 12) => { S.prop({ kind: 'bolt', x, h: 260, life, seed: rndi(0, 999) }); sfx('shock'); flash(3, '#c8e8ff'); shake(5, 10); };
  bolt(a.x, 16); yield* S.wait(4); // the lightning strikes him: he comes out as the pharaoh with Thor's axe
  flash(5, '#ffe080'); S.poof(a.x, -44);
  S.set(a, { pose: 'super_2|victory_1', fbTint: ['#f0c060', .35] }); S.say(a.x, -118, 'ALL FATHERS', '#ffe060');
  // [ONE SLOGAN] S.say(a.x, -118, '¡EL FARAÓN!', '#f0c060');
  for (let i = 0; i < 50; i++) { a.ov.dy = -Math.abs(Math.sin(i * .2)) * 3; if (i % 16 === 8) bolt(a.x + rnd(-90, 90), 8); yield; }
  sfx('jump'); // take off
  for (let i = 1; i <= 18; i++) { a.ov.dy = -80 * easeOut(i / 18); if (i % 3 === 0) S.F.dust(a.x, 2); yield; }
  yield* S.wait(10);
  const [lo, hi] = S.bounds(), x1 = clamp(v.x - d * 22, lo, hi), dx = x1 - a.x;
  S.set(a, { pose: 'super_3|jump_kick', fbTint: ['#f0c060', .35], dy: -80 }); sfx('dash'); // the dive
  for (let i = 1; i <= 16; i++) { const k = easeIn(i / 16); a.ov.dx = dx * k; a.ov.dy = -80 + 56 * k; if (i % 2 === 0) S.emit('speed', a.x + a.ov.dx - d * 40, a.ov.dy + rnd(-30, -6), -d * 6, 0, 8); yield; }
  bolt(v.x, 14); S.boom(v.x, -34, true); flash(4, '#ffe080'); shake(12, 24); // the axe brings the lightning down on him
  S.finish(d * 9, -9.5);
  a.x = x1; S.set(a, { pose: 'super_4|victory_2', fbTint: ['#f0c060', .35] }); S.F.dust(a.x, 10); sfx('fall');
  yield* S.wait(24);
  S.poof(a.x, -44); a.ov = null; // back to normal
});
// Mido: grows giant and stomps
addSuper('mido', '¡PISOTÓN GIGANTE!', function* (S, a, v, d) {
  const big = 2.6; S.set(a, { pose: 'super_1|victory_2', fbTint: ['#ff5030', .15] });
  for (let i = 1; i <= 60; i++) { a.ov.scale = 1 + (big - 1) * easeIn(i / 60); if (i % 10 === 0) { sfx('hitL'); shake(2 + i / 20, 6); } yield; }
  yield* S.wait(16);
  const x0 = a.x, x1 = v.x - d * 10; S.set(a, { pose: 'super_2|jump_3', scale: big }); sfx('jump');
  for (let i = 1; i <= 26; i++) { const k = i / 26; a.ov.dx = (x1 - x0) * k; a.ov.dy = -Math.sin(Math.PI * k) * 60; yield; }
  a.ov.dy = 0; S.set(v, { pose: 'knockdown_2|ko', sq: .4 });
  S.boom(v.x, -6, true); shake(16, 30); flash(4, '#ffffff'); S.F.dust(v.x, 20); sfx('fall');
  yield* S.wait(20);
  S.finish(d * 2, -3);
  S.set(a, { pose: 'super_3|victory_2', scale: big, dx: x1 - x0 });
  for (let i = 1; i <= 30; i++) { a.ov.scale = big - (big - 1) * easeOut(i / 30); yield; }
  a.ov = null;
});
// Arturo: summons a robot dog that runs at the opponent
addSuper('arturo', '¡PERRO ROBOT!', (S, a, v, d) => superRunOver(S, a, v, d, { kind: 'robodog', frames: ['robodog', 'robodog_2'], say: '¡A POR ÉL!', speed: 8, col: '#60c0ff' }));
// Alejandro: Freddy the animatronic bear walks in and jumpscares the opponent
addSuper('al', '¡JUMPSCARE!', function* (S, a, v, d) {
  S.set(a, { pose: 'super_1|victory_2' }); S.say(a.x, -100, '5 NOCHES...', '#c8a060');
  const [lo, hi] = S.bounds(), fr = S.prop({ kind: 'freddy', x: d > 0 ? hi + 60 : lo - 60, f: -d });
  for (let i = 0; i < 300 && d * (fr.x - (v.x + d * 34)) > 0; i++) { fr.x -= d * 1.6; if (i % 20 === 0) sfx('tick'); yield; }
  yield* S.wait(20);
  fr.scare = 1; sfx('shout'); flash(8, '#000000'); shake(14, 30); S.say(v.x, -110, '¡AAAAH!', '#ff3030');
  S.set(v, { pose: 'hit|idle_1', jitter: 3 }); yield* S.wait(30);
  S.boom(v.x, -40, true); S.finish(d * 8, -9);
  S.set(a, { pose: 'super_2|victory_2' }); yield* S.wait(30); for (let i = 1; i <= 20; i++) { fr.alpha = 1 - i / 20; yield; }
  fr.dead = true; a.ov = null;
});
// Max: plugs two cables into the opponent and electrocutes them
addSuper('max', '¡ELECTROCUCIÓN!', function* (S, a, v, d) {
  S.set(a, { pose: 'super_1|special_3' }); S.say(a.x, -100, '¡CONECTADO!', '#ffe040');
  const c = S.prop({ kind: 'cables', x: a.x, w: 0 });
  for (let i = 1; i <= 20; i++) { c.w = Math.abs(v.x - a.x) * i / 20; yield; }
  c.live = 1; S.set(v, { pose: 'hit|idle_1', jitter: 3, tint: ['#fff060', .55] });
  for (let i = 0; i < 70; i++) { if (i % 6 === 0) { sfx('shock'); flash(1, '#fff8a0'); } if (i % 3 === 0) S.F.spark(v.x + rnd(-10, 10), S.chest(v) + rnd(-20, 20), 'hit'); yield; }
  c.dead = true; S.boom(v.x, S.chest(v), true); S.finish(d * 6, -8);
  S.set(a, { pose: 'super_2|victory_2' }); yield* S.wait(30); a.ov = null;
});
// Nando: his BMW X7 runs the opponent over
addSuper('nando', '¡BMW X7!', (S, a, v, d) => superRunOver(S, a, v, d, { kind: 'bmw', crew: true, say: '¡PASO, QUE LLEGO TARDE!', speed: 14 }));
// Esther: drinks a matcha, then a laser beam disintegrates the opponent
addSuper('esther', '¡MATCHA LÁSER!', function* (S, a, v, d) {
  const cup = S.prop({ kind: 'matcha', x: a.x + d * 10, y: -58, hidden: !!frameOf(a, 'super_1') }); // in her hand in sheet F
  S.set(a, { pose: 'super_1|victory_2' }); S.say(a.x, -100, '*SORBO*', '#9ad070'); yield* S.wait(50);
  cup.dead = true; flash(3, '#c0ff90');
  S.set(a, { pose: 'super_2|special_3' });
  const beam = S.prop({ kind: 'beam', x: a.x + d * 24, y: S.chest(a), w: 0 }); sfx('shock');
  for (let i = 1; i <= 10; i++) { beam.w = (Math.abs(v.x - a.x) + 60) * i / 10; yield; }
  S.set(v, { pose: 'hit|idle_1', jitter: 2, tint: ['#80ff60', .6] });
  for (let i = 0; i < 60; i++) {
    v.ov.alpha = 1 - i / 60; if (i % 2 === 0) S.emit('splash', v.x + rnd(-12, 12), rnd(-70, -4), rnd(-1, 1) + d * 1.5, rnd(-2, 0), 20);
    if (i % 8 === 0) sfx('shock'); yield;
  }
  beam.dead = true; S.finish(d * 4, -6);
  yield* S.wait(30); a.ov = null;
});
// Abdulla: Mario (or Borja) holds the opponent while Abdulla punches
addSuper('abdulla', '¡SUJÉTAMELO!', function* (S, a, v, d) {
  const mate = [ 'mario', 'borja' ].find(id => id !== v.kind && id !== a.kind) || 'mario';
  const ally = S.prop({ kind: 'ally', x: v.x + d * 14, f: -d, who: mate });
  S.poof(ally.x); S.say(ally.x, -110, '¡YA LO TENGO!', CH[mate].color);
  S.set(v, { pose: 'hit|idle_1' }); yield* S.wait(30);
  const x0 = a.x, x1 = v.x - d * 30; S.set(a, { frames: ['walk_fwd_1', 'walk_fwd_3', 'walk_fwd_5'], every: 4 });
  for (let i = 1; i <= 14; i++) { a.x = lerp(x0, x1, i / 14); yield; }
  for (let i = 0; i < 8; i++) {
    S.set(a, { pose: i % 2 ? 'strong_2' : 'punch_2' }); S.boom(v.x - d * 6, S.chest(v) + rnd(-8, 8), false); S.set(v, { pose: 'hit|idle_1', jitter: 2 });
    yield* S.wait(6);
  }
  S.set(a, { pose: 'super_1|strong_2' }); S.poof(ally.x); ally.dead = true;
  S.boom(v.x, S.chest(v), true); S.finish(d * 9, -9);
  yield* S.wait(16); S.set(a, { pose: 'super_2|victory_2' }); yield* S.wait(30); a.ov = null;
});
// Dani: a giant rubber duck comes in and pecks the opponent
addSuper('dani', '¡MICROPATO!', function* (S, a, v, d) {
  S.set(a, { pose: 'super_1|victory_2' }); S.say(a.x, -100, '¡CUAC!', '#ffd040');
  const [lo, hi] = S.bounds(), duck = S.prop({ kind: 'duck', x: d > 0 ? hi + 90 : lo - 90, f: -d });
  for (let i = 0; i < 300 && d * (duck.x - (v.x + d * 50)) > 0; i++) { duck.x -= d * 3; duck.y = -Math.abs(Math.sin(i * .25)) * 4; yield; }
  duck.y = 0;
  for (let i = 0; i < 4; i++) { duck.peck = 1; duck.kind = 'duck_2'; S.boom(v.x, -60, false); sfx('meow'); S.set(v, { pose: 'hit|idle_1', jitter: 2 }); yield* S.wait(8); duck.peck = 0; duck.kind = 'duck'; yield* S.wait(8); }
  duck.peck = 1; duck.kind = 'duck_2'; S.boom(v.x, -50, true); S.finish(d * 9, -9.5);
  yield* S.wait(30); for (let i = 1; i <= 20; i++) { duck.alpha = 1 - i / 20; yield; }
  duck.dead = true; a.ov = null;
});
// Adri: throws a huge cake
addSuper('adri', '¡TARTAZO!', (S, a, v, d) => superDrop(S, a, v, d, { kind: 'cake', say: '¡FELIZ CUMPLE!', col: '#ff8ac8', held: true }));

// ---------- code-drawn super props (pen(g, f): x forward, y up = negative, anchor at the feet) ----------
Object.assign(PROP_CENTRED, { coin: 1, matcha: 1 });
// sizes of the sheet F props in game units (['w' | 'h', n] = resized to that width / height); missing ones are code-drawn
Object.assign(PROP_SIZE, { container: ['w', 120], chair: ['h', 62], sphinx: ['w', 170], robodog: ['h', 50], robodog_2: ['h', 50], bmw: ['w', 240], duck: ['h', 120], duck_2: ['h', 97], cake: ['w', 70] });
Object.assign(PROP_DRAW, {
  // a lightning bolt from the sky down to (0, 0): p.h tall, its zigzag changes every 2 ticks (Arsany's ALL FATHERS)
  bolt(g, f, p) {
    let s = (Math.floor(p.t / 2) + 1) * 9301 + (p.seed || 0); const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const pts = [[0, -p.h]]; for (let y = -p.h + 14; y < 0; y += 10 + r() * 10) pts.push([Math.round((r() - .5) * 22), Math.round(y)]); pts.push([0, 0]);
    const seg = (w, c) => { g.fillStyle = c; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) g.fillRect(Math.round(x0 + (x1 - x0) * k / n) - (w >> 1), Math.round(y0 + (y1 - y0) * k / n) - (w >> 1), w, w); } };
    seg(5, '#1a2a6a'); seg(3, '#6ac8ff'); seg(1, '#ffffff');
    if (p.t < 4) { g.fillStyle = 'rgba(200,232,255,.7)'; g.fillRect(-10, -4, 20, 4); }
  },
  container(g, f) { // a blue Docker shipping container
    const P = pen(g, f);
    P.o(-50, -56, 100, 56, '#2a7ae0'); for (let x = -46; x < 48; x += 8) P.r(x, -52, 2, 48, '#1a5ab0');
    P.r(-50, -56, 100, 3, '#6ab0ff'); P.o(-20, -38, 40, 18, '#ffffff'); text(g, 'DOCKER', 0, -33, { align: 'center', color: '#2a7ae0' });
  },
  cake(g, f) { // a three-layer birthday cake
    const P = pen(g, f);
    P.o(-44, -24, 88, 24, '#f8d8e0'); P.o(-32, -44, 64, 20, '#ffe8f0'); P.o(-20, -60, 40, 16, '#f8d8e0');
    for (const [y, w] of [[-24, 88], [-44, 64], [-60, 40]]) for (let x = -w / 2; x < w / 2; x += 8) P.c(x + 4, y + 1, 6, '#ff6aa0');
    for (const x of [-10, 0, 10]) { P.o(x - 1, -70, 3, 10, '#8ac8ff'); P.c(x, -74, 4, '#ffd040'); }
  },
  chair(g, f, p) { // black office chair on wheels
    const P = pen(g, f);
    P.o(-14, -60, 6, 34, '#1e1e24'); P.o(-14, -30, 30, 6, '#2a2a30'); P.o(-1, -24, 3, 14, '#6a707c');
    P.o(-14, -10, 30, 2, '#4a4a54'); for (const x of [-12, 12]) { P.c(x, -4, 7, OUTL); P.c(x, -4, 5, '#3a3a44'); }
  },
  sphinx(g, f) { // a sandstone sphinx lying down, head up
    const P = pen(g, f), S1 = '#d8b070', S2 = '#a8804a';
    P.o(-70, -30, 110, 30, S1); P.r(-70, -30, 110, 3, '#f0d090'); P.o(30, -14, 40, 14, S1);
    P.o(10, -82, 36, 52, S1); P.po([[4, -80], [52, -80], [56, -40], [0, -40]], '#3a6ab0'); P.o(16, -76, 24, 34, S1);
    P.r(20, -66, 5, 3, OUTL); P.r(31, -66, 5, 3, OUTL); P.r(26, -56, 4, 6, S2); P.r(22, -48, 12, 2, S2);
    for (let x = -64; x < 30; x += 14) P.r(x, -16, 10, 1, S2);
  },
  robodog(g, f, p) { // a four-legged robot dog
    const P = pen(g, f), step = (p.t >> 2) % 2;
    P.o(-20, -30, 36, 14, '#c8ccd6'); P.r(-20, -30, 36, 3, '#eef0f6'); P.o(14, -40, 16, 12, '#9aa0ac'); P.r(22, -36, 4, 2, '#30c0ff');
    for (const [x, k] of [[-16, 0], [-8, 1], [6, 0], [12, 1]]) P.o(x, -16, 3, k === step ? 16 : 14, '#6a707c');
  },
  freddy(g, f, p) { // a brown animatronic bear with a top hat
    const P = pen(g, f), B = '#8a5a30', scare = p.scare;
    P.o(-16, -70, 32, 50, B); P.r(-10, -60, 20, 30, '#c89a60'); P.o(-14, -20, 10, 20, B); P.o(4, -20, 10, 20, B);
    P.o(-14, -100, 28, 30, B); P.c(-12, -100, 10, B); P.c(12, -100, 10, B); P.o(-8, -112, 16, 10, '#18181c'); P.o(-12, -104, 24, 2, '#18181c');
    P.r(-8, -92, 5, 4, scare ? '#ffffff' : '#60c0ff'); P.r(3, -92, 5, 4, scare ? '#ffffff' : '#60c0ff');
    P.o(-8, -80, 16, scare ? 10 : 4, scare ? '#3a0a0a' : '#5a3a20'); if (scare) for (let x = -6; x < 8; x += 3) P.r(x, -80, 2, 3, '#ffffff');
  },
  bmw(g, f, p) { // a big black SUV
    const P = pen(g, f);
    P.po([[-90, -14], [-90, -40], [-70, -44], [-50, -70], [40, -70], [60, -46], [90, -40], [92, -14]], '#18181e');
    P.po([[-44, -66], [-10, -66], [-10, -46], [-62, -46]], '#6a8aa8'); P.po([[-4, -66], [36, -66], [52, -46], [-4, -46]], '#6a8aa8');
    P.r(86, -38, 6, 4, '#fff4a0'); P.r(80, -30, 10, 4, '#6a707c'); P.r(-88, -36, 4, 4, '#ff3030');
    for (const wx of [-56, 56]) { P.c(wx, -14, 28, OUTL); P.c(wx, -14, 24, '#1a1a1e'); P.c(wx, -14, 12, '#c8c8d0'); }
  },
  laptop(g, f, p) {
    const P = pen(g, f);
    P.o(-10, -2, 20, 2, '#9aa0ac'); P.p([[-8, -2], [-4, -16], [10, -16], [6, -2]], OUTL); P.p([[-7, -3], [-3, -15], [9, -15], [5, -3]], '#141820');
    if ((p.t >> 2) % 2) P.r(-1, -10, 4, 2, '#f4c020');
  },
  coin(g, f, p) { const w = Math.max(1, Math.round(Math.abs(Math.cos(p.t * .4)) * 8)); g.fillStyle = OUTL; g.fillRect(-w / 2 - 1, -5, w + 2, 10); g.fillStyle = '#f4c020'; g.fillRect(-w / 2, -4, w, 8); if (w > 4) { g.fillStyle = '#a87810'; g.fillRect(-1, -2, 2, 4); } },
  matcha(g, f) { const P = pen(g, f); P.o(-4, -5, 8, 10, '#f4f0e6'); P.r(-3, -4, 6, 3, '#7ab040'); P.r(4, -2, 2, 4, '#f4f0e6'); },
  beam(g, f, p) { // the laser, p.w units long, from the hands forward
    const w = Math.max(2, p.w | 0), k = (p.t >> 1) % 2;
    g.fillStyle = '#40c020'; g.fillRect(f > 0 ? 0 : -w, -9 - k, w, 18 + k * 2); g.fillStyle = '#b0ff80'; g.fillRect(f > 0 ? 0 : -w, -5, w, 10); g.fillStyle = '#ffffff'; g.fillRect(f > 0 ? 0 : -w, -2, w, 4);
  },
  cables(g, f, p) { // two cables from Max's hands to the opponent, sparking once plugged in
    const P = pen(g, f), w = p.w | 0;
    for (const y of [-44, -30]) for (let x = 0; x < w; x += 4) P.r(x, y + Math.round(Math.sin((x + p.t * (p.live ? 3 : 0)) * .3) * 2), 4, 2, y < -40 ? '#e83030' : '#2a2a30');
    if (p.live && p.t % 4 < 2) for (let i = 0; i < 4; i++) P.l(rnd(0, w), -50 + rnd(-6, 6), rnd(0, w), -24 + rnd(-6, 6), 1, '#fff060');
  },
  pipe(g, f, p) { // a green pipe with a carnivorous plant
    const P = pen(g, f), k = p.plant || 0;
    if (k > 0) {
      const top = -40 - 34 * k + (p.lunge ? -6 : 0), lean = p.lunge ? 14 : 0;
      P.l(0, -40, lean, top, 6, OUTL); P.l(0, -40, lean, top, 4, '#30a040');
      P.c(lean, top - 8, 26, OUTL); P.c(lean, top - 8, 24, '#e02828'); for (const [x, y] of [[-6, -14], [5, -16], [-2, -4], [8, -6]]) P.c(lean + x, top + y, 5, '#ffffff');
      if (p.open) { P.p([[lean + 2, top - 8], [lean + 14, top - 16], [lean + 14, top]], '#ffffff'); P.p([[lean + 4, top - 8], [lean + 13, top - 14], [lean + 13, top - 2]], '#6a0a0a'); }
    }
    P.o(-14, -40, 28, 40, '#30a040'); P.r(-12, -40, 4, 40, '#70e080'); P.o(-18, -50, 36, 12, '#30a040'); P.r(-16, -50, 5, 12, '#70e080');
  },
  duck(g, f, p) { // a giant yellow rubber duck
    const P = pen(g, f), pk = p.peck ? 1 : 0;
    P.c(-6, -34, 64, OUTL); P.c(-6, -34, 60, '#f8d020'); P.c(-14, -38, 30, '#fff060');
    const hx = 22 + pk * 14, hy = -74 + pk * 18;
    P.c(hx, hy, 40, OUTL); P.c(hx, hy, 36, '#f8d020'); P.c(hx + 6, hy - 4, 8, '#1a1a1a'); P.c(hx + 7, hy - 6, 3, '#ffffff');
    P.po([[hx + 16, hy + 2], [hx + 34, hy + 4], [hx + 16, hy + 10]], '#f07a20');
  },
  ally(g, f, p) { // the friend who holds the opponent (Abdulla's super), drawn with his sprite
    const def = CH[p.who]; if (!def) return;
    const [s] = superFrame({ def }, 'block|idle_1'); drawSprEx(g, s, 0, 0, f, {});
  },
});

// ---------- floor items: one per friend, thrown into the arena by that friend from the crowd (items.js) ----------
// kind: throw (□ throws it) | floor (□ puts it down and it goes for the opponent) | trap (□ puts it down) | power (works
// when picked up). fx: the effect of a clean hit (ITEM_FX); pop: the text shown then
Object.assign(ITEMS, {
  portatil: { owner: 'jaime', name: 'PORTÁTIL CON VPN', kind: 'throw', obj: 'laptop', dmg: 9, fx: 'hacked', pop: '¡VPN CAÍDA!' },
  voley: { owner: 'borja', name: 'BALÓN DE VÓLEY', kind: 'throw', ball: 'volley', d: 16, dmg: 7, bounce: 1 },
  mancuerna: { owner: 'mario', name: 'MANCUERNA', kind: 'throw', obj: 'dumbbell', dmg: 13, kd: 1, heavy: 1 },
  calcetines: { owner: 'beatriz', name: 'CALCETINES LOCOS', kind: 'throw', obj: 'socks', dmg: 4, fx: 'tied', pop: '¡QUÉ CANTE!' },
  cafe: { owner: 'arsany', name: 'CAFÉ DERRAMADO', kind: 'trap', obj: 'spill', dmg: 5 },
  bocadillo: { owner: 'mido', name: 'BOCADILLO', kind: 'power', obj: 'sandwich', heal: 25 },
  sable: { owner: 'arturo', name: 'SABLE LÁSER', kind: 'throw', obj: 'saber', dmg: 12, kd: 1 },
  altavoz: { owner: 'al', name: 'ALTAVOZ AC/DC', kind: 'throw', obj: 'speaker', dmg: 6, fx: 'stuck', pop: '¡A TODO VOLUMEN!' },
  casco: { owner: 'max', name: 'CASCO DE F1', kind: 'power', obj: 'helmet', fx: 'armor', pop: '¡MODO CARRERA!' },
  panal: { owner: 'nando', name: 'PAÑAL SUCIO', kind: 'trap', obj: 'nappy', dmg: 5 },
  hacienda: { owner: 'esther', name: 'CARTA DE HACIENDA', kind: 'throw', obj: 'letter', dmg: 12, kd: 1, pop: '¡HACIENDA SOMOS TODOS!' },
  minidron: { owner: 'abdulla', name: 'MINIDRON', kind: 'floor', obj: 'minidrone', dmg: 9, kd: 1 },
  herramientas: { owner: 'dani', name: 'CAJA DE HERRAMIENTAS', kind: 'throw', obj: 'toolbox', dmg: 13, kd: 1, heavy: 1 },
  tarta: { owner: 'adri', name: 'TROZO DE TARTA', kind: 'throw', obj: 'cakeslice', dmg: 5, fx: 'slow', pop: '¡PRINGADO!' },
});
// their code-drawn stand-ins (standIn(w, h, colour of the cell at x, y)), until an objects sheet draws them
const inEll = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
Object.assign(OBJ_STANDIN, {
  socks: () => standIn(16, 14, (x, y) => { // two striped green and pink socks
    for (const [x0, col] of [[1, '#40d060'], [8, '#ff6ab0']]) {
      if ((x >= x0 && x <= x0 + 4 && y >= .5 && y <= 10) || (x >= x0 && x <= x0 + 7 && y > 9 && y <= 13.5)) return Math.floor(y) % 3 === 0 ? '#f4f4f0' : col;
    }
    return null;
  }),
  spill: () => standIn(22, 6, (x, y) => inEll(x, y, 11, 3.4, 10.5, 2.5) ? (inEll(x, y, 8, 2.6, 3, 1) ? '#c8925a' : '#5a3216') : null),
  sandwich: () => standIn(20, 10, (x, y) => { // a long bocadillo, with ham and lettuce peeking out
    if (!inEll(x, y, 10, 5, 9.6, 4.6)) return null;
    if (y > 4.2 && y < 5.6) return x % 4 < 2 ? '#e86a7a' : '#60c040';
    return y < 2 ? '#f0c070' : y > 8.4 ? '#a06a2a' : '#d89a48';
  }),
  saber: () => standIn(26, 6, (x, y) => { // a toy lightsaber: black and silver hilt, glowing blade
    if (x < 7 && y >= 1.5 && y <= 4.5) return x % 2 < 1 ? '#c8ccd6' : '#2a2a30';
    if (x >= 7 && x <= 25.5 && y >= 2 && y <= 4) return y > 2.6 && y < 3.4 ? '#ffffff' : '#40a0ff';
    return null;
  }),
  speaker: () => standIn(14, 18, (x, y) => { // a black speaker with two cones and a red AC/DC-style bolt
    if (x < .4 || x > 13.6 || y < .4 || y > 17.6) return null;
    if (inEll(x, y, 7, 11.5, 4.6, 4.6)) return inEll(x, y, 7, 11.5, 1.6, 1.6) ? '#6a6a74' : '#2a2a32';
    if (inEll(x, y, 7, 4.4, 2.4, 2.4)) return '#3a3a44';
    return x > 11 && y > 1.5 && y < 4 ? '#e82020' : '#141418';
  }),
  helmet: () => standIn(18, 14, (x, y) => { // a red F1 helmet with a dark visor
    if (!inEll(x, y, 9, 8, 8.6, 7.4) || y > 13.4) return null;
    if (y > 5 && y < 8.6 && x > 9) return '#1a2030';
    return y < 3 ? '#ff5a5a' : y > 11 ? '#8a1010' : x < 4 && y > 8 ? '#f4f4f0' : '#d81e1e';
  }),
  nappy: () => standIn(16, 12, (x, y) => { // a used nappy
    if (y < 1 || y > 11.5 || x < .5 || x > 15.5 || (y > 6 && Math.abs(x - 8) > 7.5 - (y - 6))) return null;
    if (inEll(x, y, 8, 6, 3, 2)) return '#8a6a2a';
    return y < 2.6 ? '#c8e0f0' : '#f4f4ee';
  }),
  letter: () => standIn(18, 12, (x, y) => { // an official envelope with a red stamp
    if (x < .4 || x > 17.6 || y < .4 || y > 11.6) return null;
    if (Math.abs(y - (x < 9 ? x * .6 : (18 - x) * .6)) < .5 && y < 6) return '#b8b0a0';
    if (x > 12 && x < 16 && y > 7 && y < 10.6) return '#c81e2a';
    return '#f2ead8';
  }),
  minidrone: () => standIn(22, 8, (x, y) => { // a small quadcopter
    if (y < 1.2 && ((x > 1 && x < 6) || (x > 16 && x < 21))) return '#c8ccd6';
    if (y >= 1.2 && y < 3 && (Math.abs(x - 3.5) < 1 || Math.abs(x - 18.5) < 1)) return '#3a3a44';
    if (y >= 2.6 && y < 7 && x > 3 && x < 19) return y > 5.6 ? '#141418' : x > 10 && x < 12 && y > 4 ? '#ff3030' : '#2a2a34';
    return null;
  }),
  toolbox: () => standIn(20, 13, (x, y) => { // a red metal toolbox with a handle
    if (y < 3.4) return (x > 6 && x < 14 && (y < 1.2 || x < 7.2 || x > 12.8)) ? '#3a3a44' : null;
    if (x < .4 || x > 19.6 || y > 12.6) return null;
    return y < 4.6 ? '#ff5a4a' : Math.abs(y - 7) < .6 ? '#8a1a14' : y > 11.6 ? '#8a1a14' : '#d8302a';
  }),
  cakeslice: () => standIn(16, 12, (x, y) => { // a slice of pink and white cake with a strawberry
    if (inEll(x, y, 11, 2, 2, 2)) return '#e81e3a';
    if (y < 3 || y > 11.6 || x < .4 || x > 15.6 || x < (11.6 - y) * 1.3 - 1) return null;
    return y < 5 ? '#fff4f8' : Math.abs(y - 8) < .8 ? '#ff8ab8' : '#f8e0c0';
  }),
});

// ---------- sidekicks: Arturo's R2-D2 always rolls along behind him (code-drawn; ChatGPT won't draw it) ----------
const COMPANION = { arturo: 'r2' };
function drawCompanion(f, g, camX) {
  if (COMPANION[f.kind] !== 'r2' || f.state === 'caught') return;
  const want = f.x - f.facing * 24 * f.s;
  if (f.r2x == null || Math.abs(f.r2x - want) > 160) f.r2x = want;
  const T = FIGHT_REF ? FIGHT_REF.tick : 0, mv = want - f.r2x; f.r2x += clamp(mv * .12, -4, 4);
  const firing = f.state === 'attack' && f.move && f.move.spawn && /^laser/.test(f.move.spawn.type);
  const x = Math.round(f.r2x - camX), y = GROUND, P = pen(g, f.facing), bob = Math.abs(mv) > 1 && T % 8 < 4 ? 1 : 0;
  g.save(); g.translate(x, y - bob);
  shadow(g, 0, bob, 16, .3);
  P.o(-6, -16, 12, 13, '#e8ecf4'); P.r(-5, -13, 3, 7, '#2a5ad8'); P.r(1, -12, 4, 2, '#2a5ad8'); P.r(1, -8, 4, 2, '#9aa0ac');   // body
  P.p([[-6, -16], [-5, -20], [-2, -22], [2, -22], [5, -20], [6, -16]], '#c8ccd6'); P.r(-4, -21, 8, 1, '#eef0f6');                    // dome
  P.r(1, -19, 2, 2, T % 30 < 15 ? '#ff3030' : '#3a3a44'); P.r(-3, -18, 2, 1, '#2a5ad8');
  P.o(-9, -14, 3, 14, '#c8ccd6'); P.o(6, -14, 3, 14, '#c8ccd6'); P.r(-10, -2, 5, 2, '#6a707c'); P.r(5, -2, 5, 2, '#6a707c');     // legs
  if (firing && T % 4 < 2) P.c(4, -19, 5, '#ff6060');
  g.restore();
}
