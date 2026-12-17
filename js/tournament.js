'use strict';
// ============================================================
//  TORNEO — single-elimination bracket for any number of the 14 fighters
//  TourneySetupScene: each fighter is JUGADOR (a human plays them), CPU or FUERA (not in the tournament).
//  TourneyScene: the bracket, the next match and, at the end, the champion.
//  The matches are normal VersusScene fights with cfg.tourney = true (versus.js calls tourneyResult).
//  The tournament is saved in localStorage, so a closed tab doesn't lose it.
// ============================================================
const T_ENT = ['h', 'c', 'x']; // JUGADOR / CPU / FUERA
const T_ENT_NAME = { h: 'JUGADOR', c: 'CPU', x: 'FUERA' };
const T_ENT_COL = { h: '#4fb3ff', c: '#ff4a5a', x: '#6a6080' };
const T_SAVE = 'ampl_torneo';
let TOURNEY = null; // { ents: { id: 'h' | 'c' }, size, rounds: [[{ a, b, w }]], cur: { r, m }, champ }

function tourneySave() { try { if (TOURNEY) localStorage.setItem(T_SAVE, JSON.stringify(TOURNEY)); else localStorage.removeItem(T_SAVE); } catch (e) { } }
function tourneyLoad() {
  if (TOURNEY) return TOURNEY;
  try { const t = JSON.parse(localStorage.getItem(T_SAVE) || 'null'); if (t && t.rounds && t.rounds[0].every(m => [m.a, m.b].every(id => !id || CH[id]))) TOURNEY = t; } catch (e) { }
  return TOURNEY;
}
// ents: { id: 'h' | 'c' } for everyone who plays. Byes (a free pass to round 2) are spread over the bracket.
function tourneyNew(ents) {
  const ids = Object.keys(ents);
  for (let i = ids.length - 1; i > 0; i--) { const j = rndi(0, i); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  let size = 2; while (size < ids.length) size *= 2;
  const M = size / 2, byes = M - (ids.length - M), byeAt = new Set();
  for (let i = 0; i < byes; i++) byeAt.add(Math.floor(i * M / byes));
  const rounds = [[]];
  for (let m = 0; m < M; m++) { const a = ids.shift(), b = byeAt.has(m) ? null : ids.shift(); rounds[0].push({ a, b, w: b ? null : a }); }
  for (let n = M / 2; n >= 1; n /= 2) rounds.push(Array.from({ length: n }, () => ({ a: null, b: null, w: null })));
  TOURNEY = { ents, size, rounds, cur: null, champ: null };
  rounds[0].forEach((m, i) => { if (m.w) tourneyAdvance(0, i); });
  tourneySave();
  return TOURNEY;
}
// the winner of match m in round r moves on
function tourneyAdvance(r, m) {
  const T = TOURNEY, w = T.rounds[r][m].w;
  if (r === T.rounds.length - 1) { T.champ = w; return; }
  T.rounds[r + 1][m >> 1][m & 1 ? 'b' : 'a'] = w;
}
// the next match to play: { r, m } or null when it's over
function tourneyNext() {
  const T = TOURNEY; if (!T || T.champ) return null;
  for (let r = 0; r < T.rounds.length; r++) for (let m = 0; m < T.rounds[r].length; m++) { const x = T.rounds[r][m]; if (x.a && x.b && !x.w) return { r, m }; }
  return null;
}
// called by VersusScene when a tournament match ends (or is skipped)
function tourneyResult(winner) {
  const T = TOURNEY; if (!T || !T.cur) return;
  const { r, m } = T.cur, x = T.rounds[r][m];
  if (x.w || (winner !== x.a && winner !== x.b)) return;
  x.w = winner; T.cur = null; tourneyAdvance(r, m); tourneySave();
}
function roundName(r) {
  const left = TOURNEY.rounds.length - r;
  return ['FINAL', 'SEMIFINALES', 'CUARTOS DE FINAL', 'OCTAVOS DE FINAL'][left - 1] || 'RONDA ' + (r + 1);
}
// who plays which side: a human always on the left (player 1) against a CPU
function tourneyCfg(x) {
  const e = TOURNEY.ents, ha = e[x.a] === 'h', hb = e[x.b] === 'h';
  if (ha && hb) return { mode: '2p', p1: x.a, p2: x.b };
  if (ha) return { mode: 'cpu', p1: x.a, p2: x.b };
  if (hb) return { mode: 'cpu', p1: x.b, p2: x.a };
  return { mode: 'cpucpu', p1: x.a, p2: x.b };
}
// a fighter's face in a square box (same framing as the select screen, scaled)
function drawFaceBox(g, id, x, y, B, o = {}) {
  g.fillStyle = o.border || OUTL; g.fillRect(x - 1, y - 1, B + 2, B + 2);
  if (!id) {
    g.fillStyle = '#1c1430'; g.fillRect(x, y, B, B);
    const s = o.bye ? '-' : '?'; tiny(g, s, x + (B - tinyW(s) >> 1), y + (B >> 1) - 2, '#6a6080');
    return;
  }
  const d = CH[id]; g.fillStyle = mix(d.color || '#888', '#141028', .5); g.fillRect(x, y, B, B);
  g.save(); g.beginPath(); g.rect(x, y, B, B); g.clip();
  const pc = portraitCanvas(d, o.expr || 'normal'), k = B / 38, w = pc.width / 2 * k, h = pc.height / 2 * k;
  g.drawImage(pc, Math.round(x + (B - w) / 2), y + Math.round(k), Math.round(w), Math.round(h));
  g.restore();
  if (o.dim) { g.fillStyle = 'rgba(10,6,20,.62)'; g.fillRect(x, y, B, B); }
}
function drawStripes(g, t) {
  g.fillStyle = '#1a0e24'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 20; i++) { g.fillStyle = '#241634'; g.fillRect(((i * 40 + t) % (W + 40)) - 40, 0, 20, H); }
}

// ============================================================
//  SETUP: who plays
// ============================================================
class TourneySetupScene {
  init() {
    this.t = 0; this.cur = 0; this.ents = {};
    const prev = TOURNEY && TOURNEY.ents;
    ROSTER.forEach(id => this.ents[id] = prev ? (prev[id] || 'x') : 'h'); // everyone plays by default
    this.resume = tourneyLoad() && !TOURNEY.champ ? 0 : -1; // a tournament left half-way: CONTINUAR / NUEVO
    playMusic('rumba'); ambient(null);
  }
  get count() { return ROSTER.filter(id => this.ents[id] !== 'x').length; }
  update() {
    this.t++; if (this.t < 8) return;
    if (this.resume >= 0) {
      if (Input.hit('up') || Input.hit('down')) { this.resume ^= 1; sfx('select'); }
      if (Input.ok()) { sfx('confirm'); if (this.resume === 0) goFade(() => new TourneyScene()); else this.resume = -1; }
      else if (Input.backHit()) { sfx('back'); goFade(() => new TitleScene()); }
      return;
    }
    const n = ROSTER.length, START = n; // the cell after the last fighter is ¡EMPEZAR!
    let c = this.cur;
    if (c === START) { if (Input.hit('up')) c = n - 1; }
    else {
      if (Input.hit('left')) c = (c + n - 1) % n;
      if (Input.hit('right')) c = (c + 1) % n;
      if (Input.hit('up') && c >= GRID_COLS) c -= GRID_COLS;
      if (Input.hit('down')) c = c + GRID_COLS < n ? c + GRID_COLS : START;
    }
    if (c !== this.cur) { this.cur = c; sfx('select'); }
    if (Input.backHit() || Input.hit('kick')) { sfx('back'); goFade(() => new TitleScene()); return; }
    if (Input.hit('special')) { // △: everyone to the next state
      const nx = T_ENT[(T_ENT.indexOf(this.ents[ROSTER[0]]) + 1) % 3]; ROSTER.forEach(id => this.ents[id] = nx); sfx('select');
    }
    if (!Input.ok()) return;
    if (this.cur === START) {
      if (this.count < 2) { sfx('back'); return; }
      sfx('confirm'); const e = {}; ROSTER.forEach(id => { if (this.ents[id] !== 'x') e[id] = this.ents[id]; });
      tourneyNew(e); goFade(() => new TourneyScene());
    } else { const id = ROSTER[this.cur]; this.ents[id] = T_ENT[(T_ENT.indexOf(this.ents[id]) + 1) % 3]; sfx('select'); }
  }
  draw(g) {
    drawStripes(g, this.t);
    textGrad(g, 'TORNEO', W / 2, 6, 16, ['#fff', '#ffe8a0', '#ffc040', '#ff8030']);
    if (this.resume >= 0) {
      text(g, 'HAY UN TORNEO A MEDIAS', W / 2, 70, { align: 'center', color: '#c8c0e0', outline: OUTL });
      ['CONTINUAR TORNEO', 'TORNEO NUEVO'].forEach((s, i) => { const on = i === this.resume; text(g, (on ? '▶ ' : '  ') + s, W / 2, 100 + i * 16, { align: 'center', color: on ? '#ffd84a' : '#c8c0e0', outline: OUTL }); });
      centerTiny(g, 'ENTER: ELEGIR   ESC: VOLVER', 214, '#8a80b0');
      return;
    }
    const BW = 38, GAP = 6, blink = (this.t >> 3) % 2;
    ROSTER.forEach((id, i) => {
      const row = Math.floor(i / GRID_COLS), inRow = Math.min(GRID_COLS, ROSTER.length - row * GRID_COLS);
      const x = Math.round(W / 2 - (inRow * BW + (inRow - 1) * GAP) / 2) + (i % GRID_COLS) * (BW + GAP), y = 28 + row * (BW + GAP + 8);
      const st = this.ents[id], on = i === this.cur;
      g.fillStyle = on ? (blink ? '#ffd84a' : '#fff') : OUTL; g.fillRect(x - 3, y - 3, BW + 6, BW + 6);
      drawFaceBox(g, id, x, y, BW, { dim: st === 'x', expr: st === 'x' ? 'normal' : 'angry' });
      const lb = T_ENT_NAME[st]; g.fillStyle = OUTL; g.fillRect(x - 3, y + BW + 2, BW + 6, 8);
      tiny(g, lb, x + (BW - tinyW(lb) >> 1), y + BW + 3, T_ENT_COL[st]);
    });
    const n = this.count, start = this.cur === ROSTER.length;
    let size = 2; while (size < n) size *= 2;
    const info = n < 2 ? 'HACEN FALTA AL MENOS 2' : n + ' LUCHADORES' + (size > n ? '  ·  ' + (size - n) + ' PASA' + (size - n > 1 ? 'N' : '') + ' DIRECTO A SEGUNDA RONDA' : '');
    centerTiny(g, info, 136, n < 2 ? '#ff8a8a' : '#c8c0e0');
    g.fillStyle = start ? (blink ? '#ffd84a' : '#fff') : OUTL; g.fillRect(W / 2 - 62, 148, 124, 20);
    g.fillStyle = n < 2 ? '#2a2038' : '#b01830'; g.fillRect(W / 2 - 60, 150, 120, 16);
    text(g, '¡EMPEZAR!', W / 2, 154, { align: 'center', color: n < 2 ? '#6a6080' : '#fff', outline: OUTL });
    centerTiny(g, 'PUÑO/ENTER: JUGADOR → CPU → FUERA   ESPECIAL: TODOS IGUAL', 180, '#e8e0ff');
    centerTiny(g, 'JUGADOR = LO JUEGA UNA PERSONA (PASAD EL MANDO)', 190, '#8fe0ff');
    centerTiny(g, 'ESCENARIO AL AZAR EN CADA COMBATE   ·   ESC: VOLVER', 204, '#8a80b0');
  }
}

// ============================================================
//  BRACKET + CHAMPION
// ============================================================
class TourneyScene {
  init() {
    this.t = 0; this.menu = -1; this.next = tourneyNext();
    if (TOURNEY.champ) { playMusic(null); setTimeout(() => playMusic('victory'), 100); this.confetti = Array.from({ length: 70 }, () => ({ x: rnd(0, W), y: rnd(-H, 0), vy: rnd(.4, 1.2), c: ['#ffd84a', '#ff4a5a', '#4fb3ff', '#8fe08a', '#fff'][rndi(0, 4)], p: rnd(0, 6) })); }
    else playMusic('rumba');
    ambient(null);
  }
  update() {
    this.t++;
    if (this.confetti) for (const c of this.confetti) { c.y += c.vy; c.x += Math.sin(this.t * .05 + c.p) * .4; if (c.y > H) c.y -= H + 10; }
    if (this.t < 12) return;
    if (this.menu >= 0) { // ESC: leave (the tournament stays saved) or keep going
      if (Input.hit('up') || Input.hit('down')) { this.menu ^= 1; sfx('select'); }
      if (Input.ok()) { sfx('confirm'); if (this.menu === 1) goFade(() => new TitleScene()); this.menu = -1; }
      else if (Input.backHit()) { this.menu = -1; sfx('back'); }
      return;
    }
    if (TOURNEY.champ) { if (this.t > 90 && (Input.ok() || Input.backHit())) { sfx('confirm'); TOURNEY = null; tourneySave(); goFade(() => new TitleScene()); } return; }
    if (Input.backHit()) { this.menu = 0; sfx('select'); return; }
    if (Input.ok() && this.next) {
      sfx('confirm'); stopMusic();
      const x = TOURNEY.rounds[this.next.r][this.next.m];
      TOURNEY.cur = this.next; tourneySave();
      const cfg = Object.assign(tourneyCfg(x), { stage: RANDOM_STAGE, tourney: true });
      goFade(() => new VersusScene(cfg), .03);
    }
  }
  // where entrant j of round r sits (round R = the champion)
  layout() {
    const T = TOURNEY, R = T.rounds.length, B = T.size >= 16 ? 16 : 20, top = 26, span = 146;
    const colW = Math.min(46, (W / 2 - 6 - B - B - 8) / Math.max(1, R - 1));
    const pos = (r, j) => {
      const count = T.size >> r, per = count / 2, left = j < per, jl = left ? j : j - per;
      const x = left ? 6 + r * colW : W - 6 - B - r * colW;
      return { x: Math.round(x), y: Math.round(top + (jl + .5) * span / per - B / 2), left };
    };
    return { R, B, pos };
  }
  entrant(r, j) { const m = TOURNEY.rounds[r][j >> 1]; return m[j & 1 ? 'b' : 'a']; }
  drawBracket(g) {
    const T = TOURNEY, { R, B, pos } = this.layout(), blink = (this.t >> 3) % 2, nx = this.next;
    // lines first
    for (let r = 0; r < R; r++) {
      const count = T.size >> r;
      for (let j = 0; j < count; j += 2) {
        const m = T.rounds[r][j >> 1], a = pos(r, j), b = pos(r, j + 1);
        if (r === R - 1) { // the final: both meet in the middle
          const cy = a.y + B / 2, wonA = m.w && m.w === m.a, wonB = m.w && m.w === m.b;
          g.fillStyle = wonA ? '#ffd84a' : '#4a3a68'; g.fillRect(a.x + B + 1, cy, W / 2 - a.x - B - 1, 1);
          g.fillStyle = wonB ? '#ffd84a' : '#4a3a68'; g.fillRect(W / 2, cy, b.x - 1 - W / 2, 1);
          continue;
        }
        const n = pos(r + 1, j >> 1), ex = a.left ? a.x + B + 1 : a.x - 1, mx = Math.round((ex + (a.left ? n.x - 1 : n.x + B + 1)) / 2);
        for (const [p, id] of [[a, m.a], [b, m.b]]) {
          const won = m.w && id && m.w === id, cy = p.y + B / 2;
          g.fillStyle = won ? '#ffd84a' : '#4a3a68';
          g.fillRect(Math.min(ex, mx), cy, Math.abs(mx - ex) + 1, 1);
          g.fillRect(mx, Math.min(cy, n.y + B / 2), 1, Math.abs(n.y + B / 2 - cy) + 1);
        }
        g.fillStyle = m.w ? '#ffd84a' : '#4a3a68';
        const nx2 = a.left ? n.x - 1 : n.x + B + 1; g.fillRect(Math.min(mx, nx2), n.y + B / 2, Math.abs(nx2 - mx) + 1, 1);
      }
    }
    // boxes
    for (let r = 0; r < R; r++) {
      const count = T.size >> r;
      for (let j = 0; j < count; j++) {
        const id = this.entrant(r, j), m = T.rounds[r][j >> 1], p = pos(r, j);
        const cur = nx && nx.r === r && nx.m === j >> 1, lost = m.w && id && m.w !== id;
        const border = cur ? (blink ? '#ffd84a' : '#fff') : id && m.w === id ? '#ffd84a' : OUTL;
        drawFaceBox(g, id, p.x, p.y, B, { dim: lost, bye: r === 0 && !id, border, expr: cur ? 'angry' : 'normal' });
        if (id && !lost && T.ents[id] === 'c') tiny(g, 'CPU', p.x + (B - tinyW('CPU') >> 1), p.y + B - 5, '#ff8a8a');
      }
    }
    // the champion's box
    const CB = B + 10, cx = W / 2 - CB / 2, cy = pos(R - 1, 0).y + B / 2 - CB / 2;
    drawFaceBox(g, T.champ, cx, cy, CB, { border: T.champ ? '#ffd84a' : '#4a3a68', expr: 'happy' });
    tiny(g, 'CAMPEÓN', W / 2 - (tinyW('CAMPEÓN') >> 1), cy - 9, '#ffd84a');
  }
  draw(g) {
    drawStripes(g, this.t);
    const T = TOURNEY;
    if (T.champ) { this.drawChamp(g); return; }
    textGrad(g, 'TORNEO', W / 2, 4, 16, ['#fff', '#ffe8a0', '#ffc040', '#ff8030']);
    this.drawBracket(g);
    // the next match
    g.fillStyle = OUTL; g.fillRect(70, 178, W - 140, 34); g.fillStyle = 'rgba(16,10,34,.92)'; g.fillRect(71, 179, W - 142, 32); g.fillStyle = '#ffd84a'; g.fillRect(71, 179, W - 142, 1);
    if (this.next) {
      const x = T.rounds[this.next.r][this.next.m], c = tourneyCfg(x), tags = c.mode === '2p' ? ['J1', 'J2'] : c.mode === 'cpu' ? ['J1', 'CPU'] : ['CPU', 'CPU'];
      centerTiny(g, roundName(this.next.r) + '  ·  SIGUIENTE COMBATE', 182, '#9fe8ff');
      text(g, CH[c.p1].name, W / 2 - 18, 192, { align: 'right', color: '#8fe0ff', outline: OUTL });
      text(g, 'VS', W / 2, 192, { align: 'center', color: '#ffd84a', outline: OUTL });
      text(g, CH[c.p2].name, W / 2 + 18, 192, { color: '#ff8a8a', outline: OUTL });
      centerTiny(g, tags[0] + ' (IZQUIERDA)  ·  ' + tags[1] + ' (DERECHA)   ·   ENTER: ¡A PELEAR!', 203, '#c8c0e0');
    }
    centerTiny(g, 'ESC: SALIR (EL TORNEO SE GUARDA)', 216, '#8a80b0');
    if (this.menu >= 0) {
      drawFade(g, .6, '#05020a');
      ['SEGUIR CON EL TORNEO', 'SALIR AL MENÚ'].forEach((s, i) => { const on = i === this.menu; text(g, (on ? '▶ ' : '  ') + s, W / 2, 92 + i * 16, { align: 'center', color: on ? '#ffd84a' : '#c8c0e0', outline: OUTL }); });
      centerTiny(g, 'EL TORNEO SE GUARDA: TORNEO → CONTINUAR', 140, '#8a80b0');
    }
  }
  drawChamp(g) {
    const d = CH[TOURNEY.champ], bob = Math.round(Math.sin(this.t * .06) * 2);
    g.fillStyle = 'rgba(255,216,74,.10)';
    for (let i = 0; i < 12; i++) { const a = this.t * .01 + i * Math.PI / 6; g.beginPath(); g.moveTo(W / 2, 150); g.lineTo(W / 2 + Math.cos(a) * 400, 150 + Math.sin(a) * 400); g.lineTo(W / 2 + Math.cos(a + .18) * 400, 150 + Math.sin(a + .18) * 400); g.fill(); }
    textGrad(g, '¡CAMPEÓN!', W / 2, 10 + bob, 32, ['#fff8d0', '#ffd860', '#ffa030', '#ff6020', '#d02818']);
    shadow(g, W / 2, 196, 30 * d.b.s * CHAR_SIZE, .5); drawSpr(g, getSprite(d, 'win', this.t, 'happy'), W / 2, 196, 1);
    text(g, d.name, W / 2, 200, { align: 'center', color: '#ffd84a', outline: OUTL, thick: 1 });
    const n = Object.keys(TOURNEY.ents).length; centerTiny(g, 'GANA EL TORNEO DE ' + n + ' LUCHADORES', 212, '#e8e0ff');
    for (const c of this.confetti) { g.fillStyle = c.c; g.fillRect(Math.round(c.x), Math.round(c.y), 2, (this.t + c.p * 10) % 20 < 10 ? 2 : 1); }
    if (this.t > 90 && (this.t >> 5) % 2) centerTiny(g, 'ENTER: MENÚ PRINCIPAL', 60, '#fff');
  }
}
