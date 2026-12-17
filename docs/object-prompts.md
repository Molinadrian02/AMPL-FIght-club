# Prompts for the object sheets (I1 and P1)

The game shows small objects:
- **Thrown in the specials:** the shield, phone, coffee cup, churros, tools, toy car…
- **On the floor:** the items the friends in the crowd throw into the arena (one per friend), which you can pick up and use on your opponent.

These two ChatGPT sheets give them the same pixel-art style as the fighters. Until a sheet exists, the game uses code-drawn stand-ins, so nothing breaks while you make them.

**What the game draws itself (don't put it in the sheets):**
- the balls: Borja's volleyball and Max's tennis balls. They're real shaded spheres that spin.
- the effects: sparks, shadows, motion trails, the laser, the coffee splash.

## Status

| Sheet | File to make | Status |
|---|---|---|
| I1, the floor items | `images/objetos/sheet_I1.png` | ✅ 2026-12-17 (the socks came out as two figures: the green one is used) |
| P1, the specials' objects | `images/objetos/sheet_P1.png` | ✅ 2026-12-17 |

## How to make each sheet

1. Open ChatGPT and **attach the reference images** listed with the sheet below. They show the style and the objects as the fighters carry them.
2. Paste the [general prompt](#general-prompt-paste-every-time), then the **sheet's list** right below it.
3. Check the result against the [checklist](#checklist). Regenerate anything that's off.
4. Save it as PNG with the exact name from the status table, in `images/objetos/` (create the folder the first time).
5. Run `python3 tools/build_sprites.py objetos` (or tell me). It cuts every object at its in-game size. The sizes are in `tools/sprites.config.js` (`objetos`), so the size you draw them at doesn't matter.

**About the order:** the tool names the objects by their order (rows, then left to right), so they must come out in the listed order. If ChatGPT swaps two, tell me: it's a one-line fix.

---

## General prompt (paste every time)

```
Create a pixel-art sprite sheet of OBJECTS for a 2D side-view fighting game (like Street Fighter II), in exactly the same pixel-art style as the attached character sprite sheets.

STYLE
- Crisp pixel art: hard square pixels, a dark outline around every object, 2–3 flat shades per colour, limited palette, the same style as the attached sheets.
- No anti-aliasing, blur, gradients or glow. No effects: no motion lines, speed trails, sparks, smoke, shadows or reflections.

OBJECTS
- Each object on its own, complete, nobody holding or wearing it.
- Draw every object BIG and detailed: at least 300 px on its longest side.
- Objects that have a front point to the RIGHT.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF everywhere. No checkerboard, gradient, floor line or shadow. Do not use magenta on the objects.
- Put the objects in exactly the order listed below, in rows (left to right, then top to bottom).
- Leave wide empty magenta space around every object (at least 60 px). Objects must never touch or overlap.
- No text, labels, numbers, frames or grid lines (only text printed on an object when the list asks for it).
- Large output, at least 2048 px wide.

OBJECTS FOR THIS SHEET
```

Then paste the sheet's list right below it.

---

## Sheet I1: the floor items (13 objects, rows of 4 or 5)

One per friend (`ITEMS` in `js/roster.js`). The volleyball is a code-drawn sphere, so it isn't here.

**Attach:** any character sheet for the style, e.g. `images/sprites/jaime/sheet_A.png`.

```
1. obj_laptop: an open laptop seen in three-quarter view from the left, so the screen and the keyboard both show. Dark grey, the screen showing a green shield with a padlock.
2. obj_dumbbell: a gym hand dumbbell lying horizontally, side view: a chrome handle with black hexagonal weights on both ends.
3. obj_socks: a pair of crazy striped socks, one green and white, one pink and white, lying side by side.
4. obj_spill: a puddle of spilled black coffee on the floor seen from a low side angle, flat and wide, with a few drops around it.
5. obj_sandwich: a long Spanish baguette sandwich (bocadillo) seen from the side, with ham and lettuce peeking out.
6. obj_saber: a toy lightsaber lying horizontally, black and silver hilt on the left, glowing blue blade pointing RIGHT.
7. obj_speaker: a black guitar amplifier speaker box seen from the front, two round speaker cones, a red lightning bolt on the top corner.
8. obj_helmet: a red and white Formula 1 racing helmet seen from the side, facing RIGHT, with a dark visor.
9. obj_nappy: a dirty baby nappy (diaper), white with a light blue waistband and a brown stain.
10. obj_letter: an official white envelope with a red government seal stamp and a little window, slightly turned.
11. obj_minidrone: a small black quadcopter drone seen from the side, four propellers on top, a tiny red light at the front.
12. obj_toolbox: a red metal toolbox with a handle on top, closed, seen from the side.
13. obj_cakeslice: a triangular slice of pink and white birthday cake with a candle on top, seen from the side.
```

## Sheet P1: the specials' objects (11 objects, rows of 4)

What the specials throw (`ROSTER_PROJ` in `js/roster.js`). The game still draws the effects (the coffee splash, the steel bars, the laser, the Claude Code creature, the bomb).

**Attach:** any character sheet for the style, e.g. `images/sprites/jaime/sheet_A.png`.

```
1. obj_shield: a green heater shield seen from the front with a golden padlock in the middle.
2. obj_flipphone: an old dark grey flip phone, open, seen from the front: small blue screen at the top, keypad at the bottom.
3. obj_cup: a white takeaway coffee cup with a dark lid and a brown cardboard sleeve, standing upright.
4. obj_churro: one long straight sugared churro lying horizontally, golden brown with ridges and sugar.
5. obj_porra: one thick porra (a big fat fried dough stick) lying horizontally, golden brown.
6. obj_invoice: a single white paper invoice sheet seen from the front, grey text lines, a green and a red total at the bottom.
7. obj_wrench: a steel adjustable wrench lying horizontally, jaws pointing RIGHT.
8. obj_hammer: a hammer lying horizontally, wooden handle on the left, steel head on the RIGHT.
9. obj_screwdriver: a screwdriver lying horizontally, yellow handle on the left, steel tip pointing RIGHT.
10. obj_rccar: a small blue remote-control toy car, side view facing RIGHT, chunky black wheels, a short antenna, no logos or brand text.
11. obj_stork: a white stork flying to the RIGHT, wings spread, seen from the side, carrying a white bundle hanging from its orange beak.
```

<!-- [OLD CHARS] the old group's object sheets (O1 specials, O2 floor items):
## Sheet O1: the specials' objects (4 objects, one row)

**Attach:**
- `images/sprites/alvaro/sheet_A.png` (his cap);
- `images/sprites/carlotis/sheet_A.png` (her sandals);
- `images/sprites/madeverXP/sheet_D.png` (his cat, in his special).

```
1. obj_cap: the white baseball cap from the attached sheet (Álvaro's), seen exactly from the side, visor pointing RIGHT. Plain white with light grey shading, a small button on top.
2. obj_sandal: one brown leather sandal like the attached sheet's (Carlottis's), seen from directly ABOVE (top view): the sole with two straps across it, toes pointing RIGHT.
3. obj_cat_1: the small black cat with green eyes from the attached sheet (MadeverXP's), leaping through the air to the RIGHT, seen from the side: front legs stretched forward, back legs stretched back, tail up, ears flat, an angry face.
4. obj_cat_2: the same black cat in mid-air, seen from the side facing RIGHT, legs tucked under its body, tail curled up.
```

## Sheet O2: the floor items (9 objects, 3 rows of 3)

**Attach:** any character sheet for the style, e.g. `images/sprites/mario/sheet_A.png`.

```
1. obj_dumbbell: a gym hand dumbbell lying horizontally, side view: a chrome handle with black hexagonal weights on both ends.
2. obj_belt: a black martial-arts belt (judo belt) tied in its knot, with the two ends hanging down, seen from the front.
3. obj_car: a small red remote-control toy sports car, side view facing RIGHT, chunky black wheels, a short antenna, no logos or brand text.
4. obj_laptop: an open laptop seen in three-quarter view from the left, so the screen and the keyboard both show. Dark grey, the screen glowing with lines of green text.
5. obj_float: an inflatable unicorn pool float ring, side view facing RIGHT: a white ring with the unicorn's head and neck at the front, a rainbow mane, a golden horn and a rainbow tail.
6. obj_firstaid: a white first-aid kit box with a carrying handle on top and a big green cross on the front.
7. obj_book: a very thick hardcover law book standing upright, slightly turned, dark red cover with gold letters "CÓDIGO PENAL".
8. obj_poop: a cartoon poop pile: brown, swirled into three tiers, with a white shine highlight (no flies, no face).
9. obj_ration: an army field ration pack: an olive-green sealed box with a black stencil-style label and a small fold-out flap.
```

-->

---

## Checklist

- [ ] The background is pure magenta `#FF00FF`, flat everywhere, with no checkerboard, gradient, floor or shadow.
- [ ] The objects are in the listed order, complete, and none touches another.
- [ ] The helmet, the saber, the tools, the toy car and the stork face **right**.
- [ ] No people, hands, effects or shadows. No text.

If one object keeps failing, generate the rest without it and tell me which one is missing. The game keeps that object's stand-in.
