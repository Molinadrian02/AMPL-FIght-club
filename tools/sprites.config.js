// ============================================================
//  Sprite build config — which image/figure becomes which pose.
//  Used by tools/sprite-cutter.html (run through tools/build_sprites.py).
//
//  Per character:
//    sheets: [{ src, poses: [...] }]  figures are detected automatically and read
//            row by row, left to right; `poses` names them in that order
//            ('skip' = unused figure, e.g. a back view or a duplicate).
//            Single-pose images: { src: 'images/sprites/alba/crouch.png', poses: ['crouch'] }
//    flip:   poses that face left in the art and must be mirrored
//    tol:    background colour tolerance (default 24; checkerboard backgrounds need ~70)
//    grid:   force the art-pixel size of a sheet (auto-detected otherwise)
//    match:  ['walk_back_1', 'walk_fwd_1'] scale this sheet so its first pose is as tall as an already-cut pose
//            (for sheets drawn at a different size than the others); matchBy: 'head' compares head widths instead.
//            For the fight sheets (A–E) this is only the starting size: the size fit below sets the final one
//    (size fit) every figure of sheets A–E is re-cut so its head is as big as idle_1's (the AI draws some rows or
//            whole sheets bigger or smaller). Figures whose head is seen like in the stance are measured and give
//            their row its size; the rest of the row (frontal victory poses, flinches…) follows. The build log
//            prints it per row: "size fit … walk_fwd_1 0.80 … -> x1.25" (0.80 = head at 80% of idle_1's).
//            fit: false on a sheet or a character turns it off. Sheets with props / palette (sheet F) are never fitted
//    area:   [x, y, w, h] part of the image that holds the drawings (e.g. inside a phone screenshot)
//    dx:     per-pose horizontal nudge of the anchor, in art pixels (to line frames up)
//    erase:  { pose: [[x, y, w, h], ...] } art-pixel boxes to clear (e.g. sheet text touching a figure)
//    portraits: { normal: 'face_front', happy: 'victory', hurt: 'hit' } — frames the
//               HUD / select faces are cut from (head area is found automatically)
//    props:  true for sheets with objects (sheet F): small objects count as figures, solid white ones aren't text
//    '_ref': a figure only used to measure the size (with match), not stored
//    matchBy: 'headTop' measures the head from its top down; headWin: [from, to] = the columns (fractions of the
//            figure's width) the head is in, when an arm or an object is beside it
//    palette: 'F' quantizes this sheet's frames with their own colours (colors: n, default 48)
//    shadow: true also removes dark magenta (a floor shadow drawn under a figure)
//    alias:  { pose: 'otherPose' } reuse a drawing for another pose
//    scale:  { pose: 1.1 } make one pose bigger/smaller by hand (on top of the size fit for sheets A–E)
//    body:   false = only use the portraits; the in-game body stays code-drawn (not enough poses yet)
//    objects: true (with size / hd) = not a fighter but a set of objects, see `objetos` at the end
//
//  Pose names the game understands (missing ones fall back to the closest):
//    stance walk_1..walk_4 punch punch2 kick block crouch crouch_block crouch_punch sweep
//    jump jump_kick jump_punch hit knockdown ko getup victory special special_1
//    super_1 super_2 super_3 face_front
// ============================================================
// HUD / select / cut-in faces: the same poses for everyone (fight stance, victory, flinch)
const FACES = { normal: 'idle_1', happy: 'victory_2', hurt: 'crouch_hit' };
const SPRITE_CONFIG = {
  // Sheets A–E from docs/roster2-prompts.md, one ChatGPT chat per fighter. Each later sheet starts at its `match` size;
  // the size fit then evens out every pose. Sheet F (supers) is still to come: see TODO.md
  borja: {
    sheets: [
      { src: 'images/sprites/borja/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/borja/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/borja/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/borja/sheet_D.png', match: ['victory_2', 'idle_1'], matchBy: 'head', poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/borja/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/borja/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'prop_chair'] }],
    portraits: FACES,
  },
  jaime: {
    sheets: [
      { src: 'images/sprites/jaime/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/jaime/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/jaime/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/jaime/sheet_D.png', match: ['victory_2', 'idle_1'], matchBy: 'head', poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/jaime/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/jaime/sheet_F.png', props: true, palette: 'F', grid: 5.5, poses: ['super_1', 'prop_container'] }],
    portraits: FACES,
  },
  mario: {
    sheets: [
      { src: 'images/sprites/mario/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/mario/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/mario/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/mario/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/mario/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/mario/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'super_2'] }],
    portraits: FACES,
  },
  beatriz: {
    sheets: [
      { src: 'images/sprites/beatriz/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/beatriz/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/beatriz/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/beatriz/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/beatriz/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/beatriz/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'super_2'] }],
    portraits: FACES,
  },
  arsany: {
    sheets: [
      { src: 'images/sprites/arsany/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/arsany/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/arsany/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/arsany/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/arsany/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'skip', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      // [OLD SUPER: ESFINGE] { src: 'images/sprites/arsany/old/sheet_F_sphinx.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'prop_sphinx'] }],
      { src: 'images/sprites/arsany/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'super_2', 'super_3', 'super_4'] }],
    portraits: FACES,
    alias: { ko: 'knockdown_2' }, // his sheet E K.O. is cut off by the image edge
  },
  mido: {
    sheets: [
      { src: 'images/sprites/mido/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/mido/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/mido/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/mido/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/mido/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'skip', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/mido/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'super_2', 'super_3'] }],
    portraits: FACES,
    alias: { ko: 'knockdown_2' }, // his sheet E K.O. is cut off by the image edge
  },
  arturo: {
    sheets: [
      { src: 'images/sprites/arturo/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/arturo/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/arturo/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/arturo/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/arturo/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/arturo/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'prop_robodog', 'prop_robodog_2'] }],
    portraits: FACES,
  },
  al: {
    sheets: [
      { src: 'images/sprites/al/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/al/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/al/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/al/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/al/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/al/sheet_F.png', props: true, palette: 'F', grid: 7.8, poses: ['super_1', 'super_2'] }],
    portraits: FACES,
  },
  max: {
    sheets: [
      { src: 'images/sprites/max/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/max/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/max/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/max/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/max/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/max/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'super_2'] }],
    portraits: FACES,
  },
  nando: {
    sheets: [
      { src: 'images/sprites/nando/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/nando/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/nando/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/nando/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/nando/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/nando/sheet_F.png', props: true, palette: 'F', grid: 5.6, poses: ['super_1', 'prop_bmw'] }],
    portraits: FACES,
  },
  esther: {
    sheets: [
      { src: 'images/sprites/esther/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/esther/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/esther/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/esther/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/esther/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/esther/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'super_2'] }],
    portraits: FACES,
  },
  abdulla: {
    sheets: [
      { src: 'images/sprites/abdulla/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/abdulla/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/abdulla/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/abdulla/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/abdulla/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/abdulla/sheet_F.png', props: true, palette: 'F', grid: 7.4, poses: ['super_1', 'super_2'] }],
    portraits: FACES,
  },
  dani: {
    sheets: [
      { src: 'images/sprites/dani/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/dani/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/dani/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/dani/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/dani/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/dani/sheet_F.png', props: true, palette: 'F', matchBy: 'headTop', match: ['super_1', 'idle_1'], poses: ['super_1', 'prop_duck', 'prop_duck_2'] }],
    portraits: FACES,
  },
  adri: {
    sheets: [
      { src: 'images/sprites/adri/sheet_A.png', poses: ['idle_1', 'idle_2', 'idle_3', 'idle_4', 'walk_fwd_1', 'walk_fwd_2', 'walk_fwd_3', 'walk_fwd_4', 'walk_fwd_5', 'walk_fwd_6'] },
      { src: 'images/sprites/adri/sheet_B.png', match: ['walk_back_1', 'walk_fwd_1'], poses: ['walk_back_1', 'walk_back_2', 'walk_back_3', 'walk_back_4', 'walk_back_5', 'walk_back_6', 'crouch', 'jump_1', 'jump_2', 'jump_3'] },
      { src: 'images/sprites/adri/sheet_C.png', match: ['punch_1', 'idle_1'], poses: ['punch_1', 'punch_2', 'strong_1', 'strong_2', 'kick_1', 'kick_2', 'crouch_punch', 'sweep_1', 'sweep_2', 'jump_kick', 'jump_punch', 'crouch_block'] },
      { src: 'images/sprites/adri/sheet_D.png', match: ['special_3', 'idle_1'], poses: ['crouch_hit', 'knockdown_1', 'knockdown_2', 'getup_1', 'getup_2', 'victory_2', 'special_1', 'special_2', 'special_3'] },
      { src: 'images/sprites/adri/sheet_E.png', match: ['stance', 'idle_1'], poses: ['face_front', 'block', 'hit', 'ko', 'victory_1', 'stance'] },
      // super (docs/roster2-prompts.md, sheet F); skipped until the file exists
      { src: 'images/sprites/adri/sheet_F.png', props: true, palette: 'F', grid: 5.6, poses: ['super_1', 'prop_cake'] }],
    portraits: FACES,
  },
  // Shared objects (docs/object-prompts.md): what the fighters throw (sheet O1) and the floor items (sheet O2), plus
  // drawings already in a sheet F. objects: true = no portraits, no size fit, no mirror-match colours. Each figure
  // is re-sampled at its in-game size, size: { pose: ['w' | 'h', units] }, with hd: 2 = twice the detail (one
  // pixel = one screen pixel, like the portraits). The game uses code-drawn stand-ins for the missing ones (objects.js).
  objetos: {
    objects: true, hd: 2,
    sheets: [
      // the 14 friends' floor items (ITEMS in js/roster.js) and the objects their specials throw (ROSTER_PROJ)
      { src: 'images/objetos/sheet_I1.png', props: true, palette: 'I1', colors: 64, poses: ['obj_laptop', 'obj_dumbbell', 'obj_socks', 'skip', 'obj_spill', 'skip', 'obj_sandwich', 'obj_saber', 'obj_speaker', 'obj_helmet', 'obj_nappy', 'obj_letter', 'obj_minidrone', 'obj_toolbox', 'obj_cakeslice'] },
      { src: 'images/objetos/sheet_P1.png', props: true, palette: 'P1', colors: 64, poses: ['obj_shield', 'obj_flipphone', 'obj_cup', 'obj_churro', 'obj_porra', 'obj_invoice', 'obj_wrench', 'obj_hammer', 'obj_screwdriver', 'obj_rccar', 'obj_stork'] },
      // [OLD CHARS] the old group's object sheets (never made) and the Greek yogurt cut from the old Marcos sheet F
      // { src: 'images/objetos/sheet_O1.png', props: true, palette: 'O1', colors: 64, poses: ['obj_cap', 'obj_sandal', 'obj_cat_1', 'obj_cat_2'] },
      // { src: 'images/objetos/sheet_O2.png', props: true, palette: 'O2', colors: 64, poses: ['obj_dumbbell', 'obj_belt', 'obj_car', 'obj_laptop', 'obj_float', 'obj_firstaid', 'obj_book', 'obj_poop', 'obj_ration'] },
      { src: 'images/objetos/yogurt_sheet.png', props: true, palette: 'O3', colors: 32, poses: ['skip', 'skip', 'skip', 'skip', 'obj_yogurt', 'skip'] }],
    size: {
      obj_laptop: ['w', 20], obj_dumbbell: ['w', 22], obj_socks: ['h', 17], obj_spill: ['w', 22], obj_sandwich: ['w', 20],
      obj_saber: ['w', 26], obj_speaker: ['h', 18], obj_helmet: ['w', 18], obj_nappy: ['w', 16], obj_letter: ['w', 16],
      obj_minidrone: ['w', 20], obj_toolbox: ['w', 20], obj_cakeslice: ['w', 16],
      obj_shield: ['h', 17], obj_flipphone: ['h', 13], obj_cup: ['h', 14], obj_churro: ['w', 18], obj_porra: ['w', 19],
      obj_invoice: ['h', 15], obj_wrench: ['w', 19], obj_hammer: ['w', 18], obj_screwdriver: ['w', 17], obj_rccar: ['w', 22],
      obj_stork: ['w', 34], obj_yogurt: ['h', 18],
      // [OLD CHARS] obj_cap: ['w', 18], obj_sandal: ['w', 16], obj_cat_1: ['w', 28], obj_cat_2: ['w', 24], obj_belt: ['w', 20],
      // obj_car: ['w', 26], obj_float: ['w', 30], obj_firstaid: ['w', 18], obj_book: ['w', 16], obj_poop: ['w', 15], obj_ration: ['w', 18],
    },
  },
};
if (typeof module !== 'undefined') module.exports = SPRITE_CONFIG;
