'use strict';
// ============================================================
//  SUPERS — each fighter's cinematic super move. It takes SUPER_DMG of life (a K.O. only if that empties the bar)
//  and can be used again every time the bar fills up.
//  [ONCE PER MATCH] until 2026-12-17 it was an instant K.O., once per match.
//  The blue bar fills while fighting (slower than before: SUPER_CHARGE). With it full, the super key
//  starts a SuperScene: after the cut-in the fight freezes and the fighter's script (a generator)
//  moves both fighters, spawns props and effects, and ends with the opponent K.O.
//  Frames come from the fighter's sheet F (super_*, prop_*, see docs/super-prompts.md). Until it exists,
//  'super_1|idle_1' falls back to idle_1 (optionally tinted) and props are drawn by code (PROP_DRAW). Each script
//  places things from the real frames' sizes when they exist (spriteHas / frameOf).
// ============================================================
// const SUPER_CHARGE = 1; // [ONCE PER MATCH] bar gained per hit (given or taken) is multiplied by this: a full bar takes most of a round
const SUPER_CHARGE = 1.4; // bar gained per hit (given or taken) is multiplied by this: about one super per round
const SUPER_DMG = 45; // life the super takes (everyone has 100)
const SUPER_TAIL = 40; // ticks the script may keep posing the attacker after a hit that is not a K.O.
const IDLE_LOOP = ['idle_1', 'idle_2', 'idle_3', 'idle_4'];
const WALK_BACK = ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6'];

const SUPERS = {}; // one entry per fighter, filled in js/roster.js

// ---------- frames & drawing ----------
// 'super_1|idle_1' -> [sprite, isStandIn]: super_1 when the fighter has it, otherwise idle_1
function superFrame(f, spec) {
  const [want, fb] = spec.split('|');
  if (typeof spriteSet !== 'function' || !spriteSet(f.def)) return [getSprite(f.def, 'idle', FIGHT_REF ? FIGHT_REF.tick : 0), true];
  if (spriteHas(f.def, want) || !fb) return [spriteFrame(f.def, want), false];
  return [spriteFrame(f.def, fb), true];
}
// sprite drawn with extra scale / vertical squash / rotation (around a point cy units above the feet)
function drawSprEx(g, s, x, y, facing, o = {}) {
  const k = (s.hd ? 1 / s.hd : (s.sc || 1)) * (o.scale || 1);
  g.save(); g.translate(Math.round(x), Math.round(y));
  if (o.rot) { const cy = o.cy || 0; g.translate(0, -cy); g.rotate(o.rot * facing); g.translate(0, cy); }
  if (o.alpha != null && o.alpha < 1) g.globalAlpha = Math.max(0, o.alpha);
  g.scale(facing * k, k * (o.sq || 1));
  g.drawImage(o.img || s.c, -s.ax, -s.ay);
  g.restore();
}
// a fighter whose drawing is taken over by a super script (Fighter.draw calls this when f.ov is set)
//   ov: { pose | frames + every, dx, dy, scale, sq, rot, cy, flip, alpha, tint, fbTint, glitch, jitter, hidden }
function drawFighterOv(f, g, camX) {
  const o = f.ov; if (o.hidden) return;
  const tick = FIGHT_REF ? FIGHT_REF.tick : 0;
  const spec = o.frames ? o.frames[Math.floor((tick - (o.t0 || 0)) / (o.every || 6)) % o.frames.length] : (o.pose || 'idle_1');
  const [spr, standIn] = superFrame(f, spec);
  const bx = f.x + (o.dx || 0) - camX, scale = o.scale || 1;
  let x = bx;
  if (o.jitter) x += rndi(-o.jitter, o.jitter);
  if (o.glitch && tick % 5 < 2) x += rndi(-5, 5);
  if (!o.noShadow) shadow(g, bx, GROUND, 26 * f.s * scale, .4);
  const tint = (standIn && o.fbTint) || o.tint;
  let img = tint ? tintedOf(spr, tint[0], tint[1]) : null;
  if (o.glitch && tick % 6 < 3) img = tintedOf(spr, '#40ff60', .5);
  drawSprEx(g, spr, x, GROUND + f.y + (o.dy || 0), f.facing * (o.flip ? -1 : 1), { scale, sq: o.sq, rot: o.rot, cy: o.cy, alpha: o.alpha, img });
}

// ---------- props ----------
// in-game size of a prop drawn from sheet F: ['w' | 'h', units] = resized to that width / height, ['k', n] = n times
// its drawn size (sheet F is cut at the character's scale, so a car or tank with the character inside fits as drawn)
const PROP_SIZE = {}; // filled in js/roster.js
const PROP_CENTRED = { pokeball: 1, note: 1, tear: 1, ball: 1 }; // anchor = centre, not feet (roster.js adds more)
const PROP_BACK = {}; // placed by their rear end (p.x)
// vehicles drawn with the character already aboard: the part of the frame he's in ([x0, y0, x1, y1], fractions of
// the frame), hidden until he gets in (p.driver / p.crew)
const PROP_CREW = {};
// the sheet F frame of a pose or prop, or null (stand-in)
const frameOf = (f, name) => spriteHas(f.def, name) ? spriteFrame(f.def, name) : null;
// props another fighter's sheet F already has: { kind: fighterId }
const PROP_FROM = {};
const propFromOther = kind => { const def = CH[PROP_FROM[kind]]; return def && spriteHas(def, 'prop_' + kind) ? spriteFrame(def, 'prop_' + kind) : null; };
const propScale = (s, kind) => { const z = PROP_SIZE[kind]; return z[0] === 'k' ? z[1] : z[1] / (z[0] === 'w' ? s.c.width : s.c.height); };
function drawProp(g, p, camX, owner) {
  if (p.hidden) return;
  const f = p.f, s = PROP_SIZE[p.kind] && (frameOf(owner, 'prop_' + p.kind) || propFromOther(p.kind));
  g.save(); g.translate(Math.round(p.x - camX), Math.round(GROUND + p.y));
  if (p.alpha < 1) g.globalAlpha = Math.max(0, p.alpha);
  if (p.rot) { const px = (p.pivot || 0) * f; g.translate(px, 0); g.rotate(p.rot); g.translate(-px, 0); }
  if (p.scale !== 1) g.scale(p.scale, p.scale);
  if (s) {
    const k = propScale(s, p.kind), w = s.c.width, h = s.c.height;
    if (PROP_BACK[p.kind]) g.translate(f * w * k / 2, 0);
    g.scale(f * k, k);
    if (p.reveal != null) { g.beginPath(); g.rect(-w / 2, -h - 1, w * p.reveal, h + 2); g.clip(); } // grows out from its back
    const hole = !(p.driver || p.crew) && PROP_CREW[p.kind];
    if (hole) { g.beginPath(); g.rect(-w / 2, -h, w, h); g.rect(-w / 2 + hole[0] * w, -h - 1, (hole[2] - hole[0]) * w, hole[3] * h + 1); g.clip('evenodd'); }
    g.drawImage(p.tint ? tintedOf(s, p.tint, .55) : s.c, -w / 2, PROP_CENTRED[p.kind] ? -h / 2 : -h);
  } else {
    if (PROP_BACK[p.kind]) g.translate(f * PROP_BACK[p.kind], 0);
    const draw = PROP_DRAW[p.kind] || PROP_DRAW[p.kind.replace(/_\d+$/, '')]; // tank_2 -> tank (the drawer checks p.kind)
    if (draw) draw(g, f, p, owner);
  }
  g.restore();
}
// pen for code-drawn props: local coords around the anchor (x forward, y up = negative), mirrored by facing
function pen(g, f) {
  const X = (x, w = 0) => Math.round(f > 0 ? x : -x - w);
  return {
    r: (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(X(x, w), Math.round(y), w, h); },
    o: (x, y, w, h, col) => { g.fillStyle = OUTL; g.fillRect(X(x - 1, w + 2), Math.round(y - 1), w + 2, h + 2); g.fillStyle = col; g.fillRect(X(x, w), Math.round(y), w, h); },
    c: (x, y, d, col) => stamp(g, x * f, y, d, col),
    p: (pts, col) => polyFill(g, pts.map(([x, y]) => pt(x * f, y)), col),
    po: (pts, col) => polyOut(g, pts.map(([x, y]) => pt(x * f, y)), col),
    l: (x0, y0, x1, y1, d, col) => seg(g, pt(x0 * f, y0), pt(x1 * f, y1), d, col),
  };
}
const PROP_DRAW = {
  // [OLD OBJECTS] ball(g, f, p) { stamp(g, 0, 0, 10, OUTL); stamp(g, 0, 0, 8, '#f4f4f4'); const a = p.t * .3 * f; g.fillStyle = '#1a1a1a'; g.fillRect(Math.round(Math.cos(a) * 2) - 1, Math.round(Math.sin(a) * 2) - 1, 2, 2); },
  // [OLD OBJECTS] tear(g) { stamp(g, 0, 0, 8, OUTL); stamp(g, 0, 0, 6, '#6ab0f0'); g.fillStyle = '#e8f6ff'; g.fillRect(-2, -2, 1, 1); },
  // the shaded balls from objects.js; the football rolls with the distance it travels, with a shadow on the floor
  ball(g, f, p) {
    p.ang = (p.ang || 0) + clamp((p.x - (p.lx == null ? p.x : p.lx)) / 9, -.45, .45); p.lx = p.x;
    const k = clamp(1 + p.y / 110, .35, 1); shadow(g, 0, -p.y, 15 * k, .32 * k);
    drawBall(g, 'football', 0, 0, 18, p.ang);
  },
  tear(g) { drawBall(g, 'tear', 0, 0, 9); },
  /* [OLD OBJECTS] the first code-drawn Poké Ball
  pokeball(g, f) {
    stamp(g, 0, 0, 12, OUTL); stamp(g, 0, 0, 10, '#f4f4f4');
    g.save(); g.beginPath(); g.rect(-6, -6, 12, 6); g.clip(); stamp(g, 0, 0, 10, '#e83030'); g.restore();
    g.fillStyle = OUTL; g.fillRect(-5, -1, 10, 2); stamp(g, 0, 0, 5, OUTL); stamp(g, 0, 0, 3, '#ffffff');
  },
  */
  pokeball(g, f, p) { p.ang = (p.ang || 0) + (p.spin || 0); drawBall(g, 'pokeball', 0, 0, 14, p.ang); }, // spin: turns per tick
  note(g, f, p) {
    const P = pen(g, f), c = p.col || '#ffd040';
    P.l(2, -1, 2, -13, 3, OUTL); P.l(2, -13, 7, -9, 3, OUTL); P.c(-1, 0, 8, OUTL);
    P.l(2, -1, 2, -13, 1, c); P.l(2, -13, 6, -9, 1, c); P.c(-1, 0, 6, c); P.c(-2, -1, 2, '#ffffff');
  },
};
// ---------- the scene ----------
class SuperScene {
  constructor(F, a) {
    this.F = F; this.a = a; this.v = a.opp; this.t = 0; this.freeze = true; this.done = false; this.koed = false;
    this.props = []; this.fx = []; this.screen = null;
    const v = this.v;
    for (const f of [a, v]) { f.y = 0; f.vx = f.vy = 0; f.move = null; f.flash = 0; f.inv = 0; }
    a.face(); v.face(); this.d = a.facing;
    a.setState('super'); v.setState('hitstun'); v.stun = 99999;
    F.projs = [];
    a.ov = { frames: IDLE_LOOP, every: 11 }; v.ov = { frames: IDLE_LOOP, every: 11 };
    this.co = (SUPERS[a.kind] || SUPERS[ROSTER[0]]).run(this, a, v, this.d);
  }
  update() {
    this.t++;
    if (this.co) { const r = this.co.next(); if (r.done) { this.co = null; this.done = true; } }
    if (this.co && this.tailT != null && this.t - this.tailT > SUPER_TAIL) { this.co = null; this.done = true; } // not a K.O.: hand the fight back
    for (const p of this.props) { p.t++; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.va; if (p.update) p.update(p); }
    this.props = this.props.filter(p => !p.dead && !(p.life && p.t >= p.life));
    for (const q of this.fx) { q.t++; q.vy += q.g; q.x += q.vx; q.y += q.vy; }
    this.fx = this.fx.filter(q => q.t < q.life);
  }
  // --- script helpers
  *wait(n) { for (let i = 0; i < n; i++) yield; }
  *until(fn, max = 240) { for (let i = 0; i < max && !fn(); i++) yield; }
  set(f, o) { f.ov = Object.assign({ t0: this.F.tick }, o); return f.ov; }
  prop(o) { const p = Object.assign({ t: 0, x: 0, y: 0, vx: 0, vy: 0, g: 0, rot: 0, va: 0, scale: 1, alpha: 1, layer: 'front', f: this.d }, o); this.props.push(p); return p; }
  emit(kind, x, y, vx, vy, life) { this.fx.push({ kind, x, y, vx, vy, life, t: 0, g: kind === 'splash' ? .22 : 0 }); }
  chest(f) { return -f.s * 34; }
  bounds() { const F = this.F; return [Math.max(F.arena.l, F.camX) + 16, Math.min(F.arena.r, F.camX + W) - 16]; } // on-screen x range
  // both fighters step back until they are at least `min` apart (room for big props)
  *spread(min) {
    const a = this.a, v = this.v, d = this.d, [lo, hi] = this.bounds();
    if (Math.abs(v.x - a.x) >= min) return;
    this.set(a, { frames: WALK_BACK, every: 5 }); this.set(v, { frames: WALK_BACK, every: 5 });
    for (let i = 0; i < 60 && Math.abs(v.x - a.x) < min; i++) {
      const na = clamp(a.x - d * 3, lo, hi), nv = clamp(v.x + d * 3, lo, hi);
      if (na === a.x && nv === v.x) break;
      a.x = na; v.x = nv; yield;
    }
    this.set(a, { frames: IDLE_LOOP, every: 11 }); this.set(v, { frames: IDLE_LOOP, every: 11 });
  }
  say(x, y, txt, col = '#ffd84a') { this.F.popup(x, y, txt, col); }
  poof(x, y = -40) { for (let i = 0; i < 12; i++) this.F.smokePuff(x + rnd(-16, 16), y + rnd(-30, 22), true); sfx('whoosh'); flash(2, '#ffffff'); }
  boom(x, y, big) { this.F.spark(x, y, big ? 'big' : 'hit'); sfx(big ? 'hitH' : 'hitM'); shake(big ? 7 : 3, big ? 16 : 6); }
  // the super lands: SUPER_DMG of life. If that empties the bar it's a K.O. and the round goes to the attacker
  // (slow motion); otherwise the opponent is knocked down and the script ends soon (SUPER_TAIL). The fight runs again.
  finish(vx, vy) {
    const F = this.F, a = this.a, v = this.v;
    v.ov = null; v.stun = 0; v.setState('idle');
    if (a.state === 'super') a.setState('idle');
    v.hp = Math.max(0, v.hp - SUPER_DMG); v.flash = 6;
    F.popup(v.x, -90, '-' + SUPER_DMG, '#ff5a3a');
    if (v.hp <= 0) F.ko(a, v);
    else { v.setState('knock'); v.move = null; this.tailT = this.t; F.stage.react('hit', v.x, a.side); }
    v.vx = vx; v.vy = vy; v.y = Math.min(v.y, -3); v.bounced = false;
    this.freeze = false; this.koed = true;
  }
  // --- drawing (called by Fight)
  draw(g, camX, layer) {
    for (const p of this.props) if (p.layer === layer) drawProp(g, p, camX, this.a);
    if (layer !== 'front') return;
    for (const q of this.fx) {
      const x = Math.round(q.x - camX), y = Math.round(GROUND + q.y), k = q.t / q.life;
      if (q.kind === 'fire') { g.globalAlpha = 1 - k * .5; stamp(g, x, y, 4 + k * 9, k < .25 ? '#fff4a0' : k < .55 ? '#ffb030' : k < .8 ? '#ff5a20' : '#6a2a20'); g.globalAlpha = 1; }
      if (q.kind === 'smoke') { g.globalAlpha = .8 * (1 - k); stamp(g, x, y, 4 + k * 10, '#9a9aa4'); g.globalAlpha = 1; }
      if (q.kind === 'speed') { g.globalAlpha = .7 * (1 - k); g.fillStyle = '#ffffff'; g.fillRect(x, y, 16, 1); g.globalAlpha = 1; }
      if (q.kind === 'splash') { g.fillStyle = k < .5 ? '#bfe4ff' : '#6ab0f0'; g.fillRect(x, y, 2, 2); }
    }
  }
  drawScreen(g) { // screen-wide overlays: S.screen = { t0, draw(g, t) }
    if (this.screen) this.screen.draw(g, this.F.tick - this.screen.t0);
  }
}

// The super scripts of the fighters are in js/roster.js
