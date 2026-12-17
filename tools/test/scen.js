// Test scenarios for the headless harness (run.sh). Results go to out/result.json, pictures to out/*.png
(async () => {
  const post = (name, o) => fetch('/r', { method: 'POST', body: JSON.stringify(Object.assign({ name }, o)) });
  const R = { errs: __errs };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  try {
    for (let i = 0; i < 400 && !(SCN instanceof TitleScene); i++) { tick(); await sleep(20); }
    R.sprites = Object.keys(SPRITES).length; R.stages = Object.keys(STAGE_IMG).length; R.title = SCN instanceof TitleScene; // expect 15 and 4
    render(); await post('title', { png: cv.toDataURL() });
    go(new SelectScene('cpu')); for (let i = 0; i < 30; i++) tick(); render(); await post('select', { png: cv.toDataURL() });
    const mode = decodeURIComponent(location.hash.slice(1));
    if (mode.startsWith('poses=')) { // every frame of one fighter, wrapped in rows, at the same scale (checks a whole redesign)
      const id = mode.split('=')[1], names = Object.keys(SPRITES[id].meta.frames), c = document.createElement('canvas'); c.width = 1600; c.height = 240 * Math.ceil(names.length / 9); const g = c.getContext('2d');
      g.fillStyle = '#5a6a7a'; g.fillRect(0, 0, c.width, c.height); g.font = '11px sans-serif';
      names.forEach((n, i) => { const s = spriteFrame(CH[id], n), k = 2 / (s.hd || 1), x = 10 + (i % 9) * 176, base = 240 * Math.floor(i / 9) + 225;
        g.drawImage(s.c, x, base - s.c.height * k, s.c.width * k, s.c.height * k); g.fillStyle = '#fff'; g.fillText(n, x, base - 206); });
      await post('poses', { png: c.toDataURL() });
    }
    if (mode.startsWith('atlas')) { // idle_1 next to every super_* / prop_* frame, at the same scale
      const ids = mode.split('=')[1].split(','), c = document.createElement('canvas'); c.width = 1600; c.height = 240 * ids.length; const g = c.getContext('2d');
      g.fillStyle = '#5a6a7a'; g.fillRect(0, 0, c.width, c.height); g.font = '12px sans-serif';
      ids.forEach((id, r) => {
        let x = 10; const base = 240 * r + 225;
        const names = ['idle_1'].concat(Object.keys(SPRITES[id].meta.frames).filter(n => /^(super|prop)_/.test(n)));
        for (const n of names) { const s = spriteFrame(CH[id], n), k = 2 / (s.hd || 1); g.drawImage(s.c, x, base - s.c.height * k, s.c.width * k, s.c.height * k); g.fillStyle = '#fff'; g.fillText(id + ' ' + n, x, 240 * r + 14); x += s.c.width * k + 20; }
        g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, base - 176, c.width, 1);
      });
      await post('atlas', { png: c.toDataURL() });
    }
    if (mode.startsWith('super1=')) { // a super from full life (no K.O.), frame by frame until the opponent is back up
      const ids = mode.split('=')[1].split(','), FW = 200, FH = 112, COLS = 12, sheet = document.createElement('canvas'); sheet.width = FW * COLS; sheet.height = FH * ids.length; const sg = sheet.getContext('2d');
      ids.forEach((id, r) => {
        go(new VersusScene({ mode: '2p', p1: id, p2: ROSTER[(ROSTER.indexOf(id) + 1) % ROSTER.length], stage: r % 4 })); const F = SCN.fight;
        for (let i = 0; i < 900 && F.phase !== 'fight'; i++) tick();
        F.p.meter = 100; F.startSuper(F.p);
        for (let t = 0, n = 0; t < 520 && n < COLS; t++) { tick(); if (t > 56 && t % 12 === 0) { render(); sg.drawImage(cv, n * FW, r * FH, FW, FH); n++; } }
      });
      await post('super1', { png: sheet.toDataURL() });
    }
    if (mode === 'rounds') { // real rounds won by K.O. (hp set low, one punch): the HUD after each one
      const FW = 800, FH = 450, sheet = document.createElement('canvas'); sheet.width = FW; sheet.height = FH * 3; const sg = sheet.getContext('2d');
      go(new VersusScene({ mode: '2p', p1: 'max', p2: 'adri', stage: 0 })); const F = SCN.fight; R.rounds = [];
      for (let k = 0; k < 3; k++) {
        for (let i = 0; i < 900 && F.phase !== 'fight'; i++) tick();
        F.e.hp = 1; F.p.x = F.e.x - 30; F.p.facing = 1; F.e.facing = -1; F.hit(F.p, F.e, MOVES.punch || Object.values(MOVES)[0], false);
        let i = 0; for (; i < 400 && !F.result; i++) tick(); for (let j = 0; j < 60; j++) tick();
        R.rounds.push({ wins: F.wins.slice(), round: F.round, phase: F.phase });
        render(); sg.drawImage(cv, 0, k * FH, FW, FH);
        for (let j = 0; j < 200 && F.phase !== 'intro' && !SCN.post; j++) tick();
      }
      await post('rounds', { png: sheet.toDataURL() });
    }
    if (mode === 'supers') { // every super 3 times in a round: 45 life each, the third K.O.s and gives the round to the attacker
      const FW = 200, FH = 112, COLS = 10, sheet = document.createElement('canvas'); sheet.width = FW * COLS; sheet.height = FH * ROSTER.length; const sg = sheet.getContext('2d');
      R.supers = {};
      for (let r = 0; r < ROSTER.length; r++) {
        const id = ROSTER[r], opp = ROSTER[(r + 1) % ROSTER.length];
        go(new VersusScene({ mode: '2p', p1: id, p2: opp, stage: r % 4 })); const F = SCN.fight;
        for (let i = 0; i < 900 && F.phase !== 'fight'; i++) tick();
        // two supers from a full bar (100 -> 55 -> 10): knockdowns, no K.O., the fight goes on and the bar can fill again
        const hps = [];
        for (let k = 0; k < 2; k++) {
          for (let i = 0; i < 600 && !F.p.canSuper(F); i++) { F.p.meter = 100; tick(); }
          F.startSuper(F.p); let i = 0; for (; i < 1400 && (F.sup || F.cutin || F.e.state !== 'idle' && F.e.state !== 'walk' && F.e.state !== 'crouch'); i++) tick();
          hps.push(Math.round(F.e.hp), F.phase, i);
        }
        // the third one K.O.s: the round goes to the attacker
        for (let i = 0; i < 600 && !F.p.canSuper(F); i++) { F.p.meter = 100; tick(); }
        F.startSuper(F.p);
        let n = 0, t = 0;
        for (; t < 1400 && F.wins[0] + F.wins[1] === 0; t++) { tick(); if (t % 30 === 0 && n < COLS) { render(); sg.drawImage(cv, n * FW, r * FH, FW, FH); n++; } }
        R.supers[id] = { ok: hps[0] === 55 && hps[1] === 'fight' && hps[3] === 10 && hps[4] === 'fight' && F.wins[0] === 1 && F.wins[1] === 0, hps, ticks: t, name: SUPERS[id] && SUPERS[id].name };
      }
      await post('supers', { png: sheet.toDataURL() });
    }
    if (mode === 'matches') { // CPU against CPU, items on: every match must reach the post-match menu
      R.matches = {};
      for (let r = 0; r < ROSTER.length; r++) {
        const id = ROSTER[r], opp = ROSTER[(r + 5) % ROSTER.length];
        GAME.items = true;
        go(new VersusScene({ mode: 'cpu', p1: id, p2: opp, stage: r % 4 })); const F = SCN.fight;
        F.p.ctrl = new AICtrl(F.p, aiForChar(id));
        let t = 0, items = 0, seen = new Set(); for (; t < 60 * 60 * 12 && !SCN.post; t++) { tick(); for (const it of F.items || []) if (!seen.has(it)) { seen.add(it); items++; } }
        R.matches[id + ' v ' + opp] = { wins: F.wins.slice(), post: !!SCN.post, min: +(t / 3600).toFixed(1), items };
        if (r === 3) { render(); await post('match', { png: cv.toDataURL() }); }
      }
    }
    if (mode === 'tourney') { // a whole 14-fighter tournament, all CPU, through the real scenes (setup, bracket, fights, champion)
      const shots = [], snap = () => { render(); const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); shots.push(c); };
      const press = a => { Input.pressed[a] = true; tick(); };
      const until = (f, n = 600) => { for (let i = 0; i < n && !f(); i++) tick(); return f(); };
      localStorage.removeItem('ampl_torneo'); TOURNEY = null;
      go(new TitleScene()); until(() => false, 20); press('start'); for (let k = 0; k < 2; k++) press('down');
      R.titleItem = SCN.items[SCN.sel]; snap(); press('start'); until(() => SCN instanceof TourneySetupScene); until(() => false, 30);
      press('special'); // everyone JUGADOR -> CPU
      R.setupAll = Object.values(SCN.ents).join(''); snap();
      SCN.cur = ROSTER.length; press('start'); until(() => SCN instanceof TourneyScene); until(() => false, 30); snap();
      R.size = TOURNEY.size; R.byes = TOURNEY.rounds[0].filter(m => !m.b).length; R.played = []; R.modes = new Set();
      for (let k = 0; k < 20 && !TOURNEY.champ; k++) {
        press('start'); if (!until(() => SCN instanceof VersusScene)) { R.stuck = 'no fight ' + k; break; }
        R.modes.add(SCN.cfg.mode); const c = SCN.cfg;
        if (!until(() => SCN.post && SCN.post.t > 70, 60 * 60 * 12)) { R.stuck = 'no post ' + k; break; }
        if (k === 0) snap();
        R.played.push(c.p1 + ' v ' + c.p2 + ' -> ' + (SCN.post.w ? c.p2 : c.p1));
        press('start'); if (!until(() => SCN instanceof TourneyScene)) { R.stuck = 'no bracket ' + k; break; }
        until(() => false, 20); if (k === 5) snap();
      }
      R.modes = [...R.modes]; R.champ = TOURNEY && TOURNEY.champ; until(() => false, 120); snap();
      // a 5-player mixed bracket (layout + who sits where), then the saved tournament after a "reload"
      tourneyNew({ mario: 'h', borja: 'c', jaime: 'h', max: 'c', adri: 'h' }); go(new TourneyScene()); until(() => false, 30); snap();
      R.small = { size: TOURNEY.size, r0: TOURNEY.rounds[0], next: tourneyNext() }; const nx = TOURNEY.rounds[R.small.next.r][R.small.next.m]; R.small.cfg = tourneyCfg(nx);
      TOURNEY = null; R.reload = !!tourneyLoad() && TOURNEY.size === 8;
      go(new TourneySetupScene()); until(() => false, 20); snap(); R.resumePrompt = SCN.resume === 0;
      const sheet = document.createElement('canvas'); sheet.width = cv.width * 2; sheet.height = cv.height * Math.ceil(shots.length / 2); const sg = sheet.getContext('2d');
      shots.forEach((c, i) => sg.drawImage(c, (i % 2) * cv.width, Math.floor(i / 2) * cv.height));
      await post('tourney', { png: sheet.toDataURL() });
    }
    if (mode === 'stages') { // every stage mid-fight (fighters apart, crowd on), one screen each
      const sheet = document.createElement('canvas'); sheet.width = cv.width * 2; sheet.height = cv.height * Math.ceil(STAGES.length / 2); const sg = sheet.getContext('2d');
      STAGES.forEach((st, i) => {
        go(new VersusScene({ mode: '2p', p1: ROSTER[i * 3 % 14], p2: ROSTER[(i * 3 + 5) % 14], stage: i })); const F = SCN.fight;
        for (let k = 0; k < 900 && F.phase !== 'fight'; k++) tick(); for (let k = 0; k < 30; k++) tick();
        render(); sg.drawImage(cv, (i % 2) * cv.width, Math.floor(i / 2) * cv.height);
      });
      R.stageNames = STAGES.map(s => s.name);
      await post('stages', { png: sheet.toDataURL() });
    }
    if (mode === 'items') { // every floor item lying on the floor, in two screens
      const sheet = document.createElement('canvas'); sheet.width = cv.width; sheet.height = cv.height * 2; const sg = sheet.getContext('2d');
      const ids = Object.keys(ITEMS);
      for (let s = 0; s < 2; s++) {
        go(new VersusScene({ mode: '2p', p1: 'jaime', p2: 'borja', stage: 1 })); const F = SCN.fight;
        for (let i = 0; i < 900 && F.phase !== 'fight'; i++) tick();
        F.p.x = F.camX + 30; F.e.x = F.camX + 370; F.items = [];
        ids.slice(s * 7, s * 7 + 7).forEach((id, i) => F.items.push({ id, it: ITEMS[id], x: F.camX + 70 + i * 44, state: 'floor', t: 0, life: 9999, from: null }));
        tick(); render(); sg.drawImage(cv, 0, s * cv.height);
      }
      R.items = ids.length;
      await post('items', { png: sheet.toDataURL() });
    }
    if (mode === 'specials') { // both specials of everyone against a standing opponent: damage dealt
      const FW = 200, FH = 112, COLS = 6, sheet = document.createElement('canvas'); sheet.width = FW * COLS * 2; sheet.height = FH * ROSTER.length; const sg = sheet.getContext('2d');
      R.specials = {};
      for (let r = 0; r < ROSTER.length; r++) for (const [k, mv] of [[0, 'special'], [1, 'special2']]) {
        const id = ROSTER[r], opp = ROSTER[(r + 1) % ROSTER.length];
        go(new VersusScene({ mode: '2p', p1: id, p2: opp, stage: 1 })); const F = SCN.fight;
        for (let i = 0; i < 900 && F.phase !== 'fight'; i++) tick();
        F.p.x = F.center - (SPECIALS[id][mv].dash ? 30 : 70); F.e.x = F.center + 70;
        const hp = F.e.hp; F.p.doMove(mv); let n = 0;
        for (let t = 0; t < 150; t++) { tick(); if (t % 12 === 4 && n < COLS) { render(); sg.drawImage(cv, (k * COLS + n) * FW, r * FH, FW, FH); n++; } }
        R.specials[id + '.' + mv] = +(hp - F.e.hp).toFixed(1);
      }
      await post('specials', { png: sheet.toDataURL() });
    }
  } catch (e) { R.exc = String(e.stack || e); }
  R.errs = __errs;
  await post('result', { data: R });
})();
