# Prompts for the stage backgrounds

The game's stages are four places of the AMPL lab at UC3M (since 17/12/2026): the hallway (vestíbulo), the lab office (laboratorio), the big open room (parque) and the hall with the car and the robots (nave). The photos are in `images/fondos/`. The four earlier places (Marcos's attic, Bene's pool, Bene's garden at dusk, the bridge) are commented out of `STAGES` as `[OLD STAGES: AMIGOS]`; their blocks stay below. This guide turns each photo into a **pixel-art background** in the same style as the fighters, with ChatGPT.

**What the game draws itself (don't worry about it in the image):**
- **The floor** the fighters stand on, in perspective: wooden planks, pool tiles, lawn or grass. Everything below the image's floor line is cut away.
- **The crowd.** The fighters who aren't fighting stand in front of the background and react to the fight. The image must have **no people**.
- The lamp glow at night and the darkening at the edges.

## Status

| Place | File to make | Status |
|---|---|---|
| Vestíbulo (hallway) | `images/fondos/arte/vestibulo.png` | ✅ In the game |
| Laboratorio (lab office) | `images/fondos/arte/laboratorio.png` | ✅ In the game |
| Parque (big open room) | `images/fondos/arte/parque.png` | ✅ In the game |
| Nave (hall with the car and robots) | `images/fondos/arte/nave.png` | ✅ In the game |
| Marcos's attic | `images/fondos/arte/casa_marcos.png` | ✅ In the game |
| Bene's pool | `images/fondos/arte/parcela_bene_1.png` | ✅ In the game |
| Bene's garden at dusk | `images/fondos/arte/parcela_bene_2.png` | ✅ In the game |
| The bridge | `images/fondos/arte/puente.png` | ✅ In the game |

ChatGPT didn't put every floor line at 75% (the attic's is at 54%), so each picture's floor line is set by hand: `horizon` in `tools/stages.config.js`. In the pool picture the trees, the sky and the gazebo's roof are above the strip the game shows, so they're cut.

## How to make each background

1. Open ChatGPT and **attach two images**:
   1. the **photo of the place** (the file is named in the place's block below);
   2. a **character sheet for the style**, e.g. `images/sprites/mario/sheet_A.png`.
2. Paste the [general prompt](#general-prompt-paste-every-time), then the **place's block** right below it.
3. Check the result against the [checklist](#checklist). Regenerate anything that's off.
4. Save it as PNG with the exact name from the status table, in `images/fondos/arte/` (create the folder the first time).
5. Tell me. I cut it to size, match the floor colours and put it in the game.

**Why the layout is so strict:** the game screen is wide (16:9) and the camera moves sideways a little, so the game uses a **wide strip** of the image:
- **Width:** the full width.
- **Height:** from about 30% of the height down to the floor line at 75%.
- **What gets cut:** the top 30% (behind the health bars) and everything below the floor line.
- **The edges:** they only show when the fighters go to a corner, so the main landmark goes in the middle.

---

## General prompt (paste every time)

```
Create a BACKGROUND for a stage of a 2D side-view fighting game (like the stages of Street Fighter II or Final Fight), based on the attached PHOTO of the place. The second attached image is a character sprite sheet from the same game: copy its pixel-art style.

FORMAT
- Landscape image, 3:2 (1536 x 1024).
- Flat front view of the place, like a theatre backdrop: we look straight at it, no strong perspective, no tilted horizon.

FLOOR LINE (very important)
- The floor line is the line where the back of the scene meets the ground. It is one straight horizontal line across the whole image, at 75% of the height (about 770 px from the top).
- Everything in the scene stands on that line (furniture, walls, the monument...). Below the line, only plain ground continuing towards the viewer: no objects (the game replaces that part with its own floor).
- The top 30% of the image is only sky, ceiling or treetops: nothing important there.
- The main landmark of the place goes in the middle 60% of the width.

SCALE
- Draw everything at a scale where a standing adult would be about 1/8 of the image height (about 128 px). But do not draw any people.

STYLE
- Crisp pixel art like the attached character sheet: hard square pixels (each pixel about 3x3 image pixels), dark outlines on objects, 2-4 flat shades per colour, limited palette.
- No anti-aliasing, blur, photo textures, gradients or glow effects.
- Keep it a little less detailed and less saturated than the characters, so fighters stand out in front of it.

STRICT RULES
- NO PEOPLE, no animals, no characters anywhere (the game adds its own crowd).
- No text, logos, labels, frames, borders or black bars (only the text the place block below asks for).
- Fill the whole image edge to edge.

PLACE
```

Then paste the place's block right below it.

---

## Place blocks

### Vestíbulo (`vestibulo`)
Photo: `images/fondos/vestibulo.jpeg`
```
The ground-floor hallway of a university engineering building, from the attached photo, under white fluorescent light.
- Top: a white ceiling of square panels.
- Back wall: the lower third covered in polished brown-red marble slabs, the upper part plain white, with two small metal ventilation grilles.
- In the middle, standing on the floor line: a wide open double doorway (two wooden doors swung open, the right one covered in brown marble pattern) into a small bright vestibule with cream walls and a cream double door at its back. Above the doorway a small dark sign plate.
- Left: a big orange-and-cream building floor-plan board on the wall, and in front of it a tall navy roll-up banner standing on the floor line with "AMPL" in big orange letters at the top and small pictures of autonomous cars, a bus and a drone (no people in the pictures).
- Right: a cork notice board with a few pinned papers.
- A yellow-and-black barrier post next to the doorway.
- Ground below the floor line: polished red-brown marble with white veins.
```

### Laboratorio (`laboratorio`)
Photo: `images/fondos/laboratorio.jpeg`
```
A cluttered university robotics research lab office, from the attached photo, in daylight.
- Back wall: plain white-grey wall. On the right, tall windows with dark frames looking out at a red brick wall.
- Along the back, standing on the floor line: long grey desks full of monitors, laptops, keyboards, tangled cables, electronics boards, water bottles, coffee cups and a red 3D printer; empty black office chairs; a big black 3D printer box on a cabinet on the right.
- On the wall: a research poster, a padel racket hanging from a hook, a small American football eagle poster.
- Ground below the floor line: beige ceramic floor tiles.
```

### Parque (`parque`)
Photo: `images/fondos/parque.jpeg`
```
A big open-plan university lab room, from the attached photo, under cold white fluorescent light.
- Top: a white ceiling with long rows of fluorescent light panels going into the distance.
- In the middle: a thick white concrete column, and behind it the room going back: desks with monitors, a whiteboard on the back wall, a window wall on the right with dark glass.
- Left, standing on the floor line: grey metal shelves with blue equipment cases, a wooden pallet and a red toolbox.
- Front left: a white table with an open-frame white computer rig (a big server/GPU tower without side panels) and a keyboard.
- Empty black and red office chairs and a white table on the right.
- Ground below the floor line: smooth light-grey floor.
```

### Nave (`nave`)
Photo: `images/fondos/nave.jpeg`
```
A big industrial robotics hall of a university, from the attached photo, under bright work lights.
- Top: a dark ceiling with metal ducts, pipes and long fluorescent lights; a yellow steel mezzanine walkway with railings at the back.
- Thick yellow steel columns standing on the floor line, red brick walls.
- Left, standing on the floor line: a white modern electric SUV seen from the side, with a roof rack full of sensors (lidar, cameras), and behind it a white wall covered in the word "robot" written in many languages.
- Middle: several white collaborative robot arms mounted on metal workstations, behind yellow-and-black safety barrier tape on yellow posts; an orange industrial robot arm at the back.
- Right: grey metal cabinets, aluminium equipment carts and a cable reel.
- Ground below the floor line: shiny red epoxy floor with a white painted lane line.
```

### Marcos's attic (`casa_marcos`)
Photo: `images/fondos/casa_marcos.jpeg`
```
Marcos's attic living room, from the attached photo, in the evening with warm indoor light.
- Back wall: white walls and a white sloped attic ceiling coming down from the top. On the left, a long horizontal window band showing the dark night outside, with a white radiator under it.
- Along the back wall, standing on the floor line: a long green corduroy couch (ribbed fabric, light olive green) with a couple of cushions, empty.
- In front of the couch, its legs on the floor line: a low dark wooden coffee table with playing cards laid out in rows, a red board-game box and a phone on it.
- Ground below the floor line: dark wooden floor.
```

### Bene's pool (`parcela_bene_1`)
Photo: `images/fondos/parcela_bene_1.jpeg`
```
The swimming pool of a Spanish country house ("parcela"), from the attached photo, on a sunny summer afternoon. We stand on the near edge of the pool, looking across it.
- The floor line is the near edge of the pool: a white stone border running straight across the whole image.
- Above it, from front to back: the blue pool water with light ripples (empty: no people; an empty white rainbow unicorn float and a black tyre float drifting in the water are welcome), the far edge of the pool, a red terracotta tiled deck, two white plastic sun loungers, a white gazebo tent with a dark table under it, a small white garden statue, a low brick wall with a white railing on the right, a tall dark-green hedge along the back, big trees above the hedge, a street lamp, blue sky with white clouds.
- Ground below the floor line: red terracotta tiles.
```

### Bene's garden at dusk (`parcela_bene_2`)
Photo: `images/fondos/parcela_bene_2.jpeg`
```
The garden of the same country house, from the attached photo, at dusk on a summer evening.
- Sky: deep purple-blue, with a pink-orange glow low on the horizon.
- On the left: a white single-storey porch building with columns, a tiled roof, tables inside and a barbecue, its light on.
- In the middle: big dark trees and a metal swing frame.
- On the right: a tall street lamp with its lamp lit (warm orange), and the back of a dark parked car cut by the right edge.
- The floor line is the far edge of the lawn. Ground below it: green lawn.
- Everything dim and bluish except the lit lamp and the porch light.
```

### The bridge (`puente`)
Photo: `images/fondos/puente.jpg`
```
The cable-stayed bridge "Puente de Castilla-La Mancha" over the river Tajo, from the attached photo, on an overcast grey day.
- In the middle: one very tall, slightly leaning white concrete pylon, with two fans of thin steel cables spreading down to both sides. Its top can reach the top of the image.
- On the left: distant green-brown hills, a road with a blue pedestrian-crossing sign and tall street lamps.
- In the middle-right, standing on the floor line: a brick monument with a large tiled sign in blue-and-yellow Talavera ceramic style, with a small coat of arms and the text "PUENTE DE CASTILLA-LA MANCHA" and "Río Tajo".
- Wild grass and dry bushes along the floor line.
- Ground below the floor line: grass.
```

---

## Checklist

- Landscape 3:2, filled edge to edge (no borders or black bars).
- The floor line is a **straight horizontal line at about 3/4 of the height**, and things stand on it.
- **No people** anywhere (empty pool floats are fine).
- The main landmark is in the middle; the top 30% is only sky or ceiling.
- Pixel art like the characters: square pixels, flat colours, no blur.
- No text, except the bridge's sign.

## When ChatGPT gets it wrong

| Problem | What to say |
|---|---|
| It adds people | "Remove all the people, keep everything else the same." |
| The floor line is tilted or curved | "Make the floor line a straight horizontal line at 3/4 of the height." |
| It comes out square or vertical | "Make it landscape 3:2 (1536 x 1024)." |
| It looks like a filtered photo, not pixel art | "Redraw it as crisp pixel art with big square pixels and flat colours, like the attached character sheet." |
| It won't use the photo because of the people in it | Attach only the character sheet; the place block describes the place on its own. |
