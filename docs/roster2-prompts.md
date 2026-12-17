# Pose prompts for the new roster (14 fighters)

The new roster replaces the 12 fighters of the first version (they stay commented out in the code). Attacks and outfits come from `Ataques.ods`.

## How each sheet is made

1. New ChatGPT chat. Attach the fighter's base sheet: `images/Fotos nuevas/Sprites/<Name>_sprite.png`.
2. Paste the **general prompt** from `docs/pose-prompts.md`, then the fighter's block below, then **one sheet list** (A, B, C, D or E) from `docs/pose-prompts.md`.
3. Save it as `images/sprites/<id>/sheet_<X>.png`.

Base sheets A–E are the same for everyone. Sheet D's `special_1..3` use the SPECIAL MOVE line of each block. Sheet F (supers) comes later, from `docs/super-prompts.md`.

## Attacks (from Ataques.ods)

| Fighter | id | Special (Ataque 2) | Super (Ataque final) |
|---|---|---|---|
| Jaime | `jaime` | something with the VPN | a Docker container falls from the sky |
| Borja | `borja` | volleyball spike | his office chair rolls in from behind and hooks the rival |
| Mario | `mario` | bars rise from the floor and hit | pulls out a laptop and fires cryptocoins at the rival |
| Beatriz | `beatriz` | throws a flip phone | Mario Bros piranha plant |
| Arsany | `arsany` | throws hot coffee in the face | is struck by lightning, turns into a winged pharaoh with Thor's axe ("ALL FATHERS") and dives onto the rival (until 2026-12-17: the Sphinx ran him over) |
| Mido (Mohamed) | `mido` | throws churros / porras | grows giant and stomps |
| Arturo | `arturo` | R2-D2 shoots a laser (R2-D2 is always with him) | summons a robot dog that attacks |
| Alejandro | `al` | the Claude Code mascot appears and attacks | Freddy from FNAF appears and attacks |
| Max | `max` | tennis ball smash | plugs two cables into the rival and electrocutes him |
| Nando | `nando` | a stork drops a dirty nappy | runs the rival over with his BMW X7 |
| Esther | `esther` | throws an invoice | drinks a matcha and summons a laser beam that disintegrates the rival |
| Abdulla | `abdulla` | a drone appears and shoots | Mario or Borja hold the rival while Abdulla hits him |
| Dani | `dani` | pulls a random tool out of his jacket and throws it | a giant "microduck" pecks the rival |
| Adri | `adri` | throws a radio-controlled car that explodes | throws a huge cake |

Balls, phones, coffee, churros and other thrown objects are drawn by the game, not by ChatGPT: the special poses only show the throwing motion, hands empty or holding the object.

## Character blocks

Each block goes after the general prompt. The reference sheet already shows the face and outfit; the block repeats it so ChatGPT doesn't drift.

### Jaime
```
CHARACTER DETAILS: Jaime. Short dark brown hair, light stubble beard, friendly smile. White T-shirt, olive-green cargo trousers with side pockets, white trainers.
SPECIAL MOVE (VPN): special_1: holds an open laptop in his front hand, looking at it. special_2: types on the laptop with the other hand. special_3: pushes the laptop forward with the front arm fully extended toward the rival, as if firing something from the screen.
```

### Borja
```
CHARACTER DETAILS: Borja. Short curly brown hair, full brown beard, athletic build. Red volleyball jersey with white side panels and a white number 7, black sports shorts, black knee pads, white socks, white trainers.
SPECIAL MOVE (volleyball spike, the ball is NOT drawn): special_1: front hand raised above the head as if tossing a ball up, looking up. special_2: jumping, hitting arm pulled far back above the head, back arched. special_3: in the air, hitting arm swung hard forward and down (spike), hand open.
```

### Mario
```
CHARACTER DETAILS: Mario. Very short dark buzz cut, round thin dark glasses, short dark beard, small hoop earring, slim build. Dark navy zip-up tracksuit jacket with white stripes on the sleeves, matching dark navy tracksuit SHORTS with white side stripes (always shorts, never long trousers), white socks, white trainers.
SPECIAL MOVE (summons bars from the floor): special_1: crouched, one palm flat on the floor. special_2: slams the palm down, knees bent. special_3: stands up sweeping the front arm upward, palm up, as if lifting something out of the floor.
```

### Beatriz
```
CHARACTER DETAILS: Beatriz. Long straight bright red hair, round thin glasses, smile. Purple shirt with the sleeves rolled up, black wide trousers with a belt, flashy green patterned socks, white trainers.
SPECIAL MOVE (throws a flip phone): special_1: holds a small closed flip phone in her raised throwing hand, arm pulled back. special_2: throwing arm swinging forward at shoulder height. special_3: follow-through, throwing arm fully extended forward, hand open and empty.
```

### Arsany
```
CHARACTER DETAILS: Arsany. Short dark hair, short beard, smile. Red polo shirt, blue jeans, white trainers.
SPECIAL MOVE (throws hot coffee): special_1: holds a white takeaway coffee cup in the front hand, close to the chest. special_2: pulls the cup back to the side, ready to splash. special_3: swings the cup forward at face height, arm extended, as if splashing its contents at the rival (no liquid drawn).
```

### Mido
```
CHARACTER DETAILS: Mido. Thick dark brown wavy hair swept back, full trimmed dark beard, no glasses, big sturdy build. FC Barcelona style football shirt with dark blue and deep red vertical stripes and yellow trim, black tracksuit trousers with white side stripes, white trainers.
SPECIAL MOVE (throws churros, NOT drawn): special_1: rear hand pulled back at shoulder height, as if holding something small. special_2: throwing arm swinging forward. special_3: throwing arm fully extended forward, hand open.
```

### Arturo
```
CHARACTER DETAILS: Arturo. Short tight dark curls, faded sides, short beard, small silver earring, big smile. Grey long-sleeved T-shirt under a dark green short-sleeved T-shirt, dark jeans, white trainers.
SPECIAL MOVE (orders his robot sidekick to fire, the robot is NOT drawn): special_1: looks down to his side, one hand raised next to the mouth as if calling. special_2: points forward at the rival with the front arm fully extended, index finger out. special_3: same pointing pose, leaning forward, the other fist pumped.
```

### Alejandro
```
CHARACTER DETAILS: Alejandro. Spiky messy brown hair, light stubble. Black leather biker jacket worn open over a black AC/DC T-shirt with the red logo, blue jeans, black boots.
SPECIAL MOVE (summons a little helper, NOT drawn): special_1: snaps his fingers with the front hand raised. special_2: sweeps the front arm forward, palm open, as if sending something toward the rival. special_3: arms crossed, confident smirk.
```

### Max
<!-- [OLD DESIGN] until 2026-12-17: red F1 team jacket, beige chinos, brown shoes, hair combed up (sheets in images/sprites/max/old/) -->
```
CHARACTER DETAILS: Max. Very short dark brown hair, receding at the temples, short full dark brown beard, thin round silver-rimmed glasses, sturdy build. Dark navy T-shirt with a small white and red graphic print on the chest (no readable text), light blue jeans, dark navy trainers, black wristwatch on the left wrist.
SPECIAL MOVE (tennis smash, the ball is NOT drawn): special_1: holds a tennis racket, free hand raised as if tossing a ball. special_2: racket pulled far back behind the head. special_3: racket swung hard forward and down, arm fully extended (serve).
```

### Nando
```
CHARACTER DETAILS: Nando. Short grey hair, short grey beard, smile. Dark navy two-piece suit with the jacket buttoned, white shirt, dark red tie, brown leather shoes, silver watch.
SPECIAL MOVE (calls a stork, NOT drawn): special_1: looks up, front hand shading the eyes. special_2: whistles with two fingers in the mouth, other arm raised pointing up. special_3: points forward at the rival with the front arm extended, grinning.
```

### Esther
```
CHARACTER DETAILS: Esther (a woman). Long straight brown hair with lighter caramel ends, warm smile. Black blazer over a white top, black trousers, pink trainers.
SPECIAL MOVE (throws an invoice): special_1: holds a sheet of paper up in the front hand, reading it. special_2: pulls the paper back to the side, ready to throw. special_3: throwing arm fully extended forward, hand open and empty, stern face.
```

### Abdulla
```
CHARACTER DETAILS: Abdulla. Short black hair, short black beard, brown skin, big smile. Black waistcoat over a white shirt with the sleeves rolled up, black trousers, black shoes.
SPECIAL MOVE (controls a drone, NOT drawn): special_1: holds a small drone remote controller with both hands at chest height. special_2: same, thumbs pushing the sticks, leaning forward. special_3: one arm pointing up and forward at the rival, the controller in the other hand.
```

### Dani
```
CHARACTER DETAILS: Dani. Messy wavy dark brown hair falling on the forehead, cheeky smirk, slim and tall. Tan-brown leather jacket worn open over a white T-shirt, dark blue jeans, brown boots, silver watch.
SPECIAL MOVE (pulls a tool out of his jacket and throws it): special_1: reaches inside the jacket with the rear hand. special_2: pulls out a big wrench, arm raised back to throw. special_3: throwing arm fully extended forward, hand open and empty.
```

### Adri
```
CHARACTER DETAILS: Adri. Short dark brown hair, smile. Pink polo shirt, blue jeans, white trainers.
SPECIAL MOVE (radio-controlled car, the car is NOT drawn): special_1: crouched, placing something small on the floor in front of him. special_2: standing, holding a radio remote controller with both hands, antenna up. special_3: same, thumbs pushing the sticks, leaning forward, excited face.
```

---

## Sheet F (supers)

One new ChatGPT chat per fighter. Attach `images/sprites/<id>/sheet_A.png`, paste the **general super prompt** from `docs/super-prompts.md`, then the fighter's block below. Save as `images/sprites/<id>/sheet_F.png`. The game draws the effects (beams, coins, sparks, cables, smoke) and the things ChatGPT refuses: the piranha-style plant (Beatriz), Freddy (Alejandro) and R2-D2 (Arturo).

| Fighter | Sheet F |
|---|---|
| all 14 | ✅ done 2026-12-16 (sizes: `grid` for Jaime, Al, Nando, Abdulla, Adri) |

### Jaime: ¡DOCKER!
```
1. super_1: Jaime pointing up at the sky with one arm, holding an open laptop in the other hand, confident grin.
2. prop_container: a big blue steel shipping container seen from the side, with the word DOCKER printed in big white letters on its side.
```
### Borja: ¡SILLAZO!
```
1. super_1: Borja pointing back over his shoulder with his thumb, smug grin.
2. prop_chair: a black ergonomic office chair on five wheels, seen from the side, facing right, empty.
```
### Mario: ¡CRIPTOLLUVIA!
```
1. super_1: Mario crouching and typing fast on an open laptop resting on his knees.
2. super_2: Mario standing, holding an open laptop with both hands, its screen turned toward the right, as if firing something out of it.
```
### Beatriz: ¡PLANTA CARNÍVORA!
```
1. super_1: Beatriz pointing down at the floor in front of her with a commanding gesture, wicked smile.
2. super_2: Beatriz laughing with her hands on her hips.
```
### Arsany: ¡FARAÓN!
<!-- [OLD SUPER: ESFINGE] until 2026-12-17: 1. super_1: Arsany raising both arms toward the sky, as if summoning something. 2. prop_sphinx: a big stone Egyptian sphinx (lion body, pharaoh head with a blue and gold striped headdress) lying down, seen from the side, facing right. (images/sprites/arsany/old/sheet_F_sphinx.png) -->
Second version (2026-12-17), made by uploading the first sheet and asking ChatGPT to redraw it with Thor's battle axe (a big Norse battle axe with a wide steel blade, a hammer head on the back and a leather-wrapped handle) instead of the crook and flail in figures 2-4: 2 axe raised, 3 diving axe first, 4 axe on the shoulder. The crook version is in `images/sprites/arsany/old/sheet_F_pharaoh_crook.png`. Lightning is code-drawn.
```
1. super_1: Arsany in his normal clothes (red polo shirt, blue jeans, white trainers), standing with both palms pressed together in front of his chest, eyes closed, concentrating, hands NOT above the head.
2. super_2: Arsany transformed into an Egyptian pharaoh: blue and gold striped nemes headdress, wide golden collar on the chest, gold arm bands, white linen kilt with a golden belt, golden sandals, and huge golden feathered wings spread wide from his back. Same face and beard. Standing proudly, holding a golden crook in the front hand.
3. super_3: the same winged pharaoh Arsany flying forward in a fast dive to the right, body almost horizontal, wings swept back, both fists punching forward.
4. super_4: the same winged pharaoh Arsany standing after landing, arms crossed over the chest holding the golden crook and flail, wings half folded, proud triumphant grin.
```
### Mido: ¡PISOTÓN GIGANTE!
```
1. super_1: Mido flexing both arms and roaring, veins popping.
2. super_2: Mido jumping, one knee raised high, about to stomp down.
3. super_3: Mido standing with one foot stomped hard on the ground, fists clenched.
```
### Arturo: ¡PERRO ROBOT!
```
1. super_1: Arturo whistling with two fingers in his mouth, other arm pointing forward.
2. prop_robodog: a white and grey four-legged robot dog seen from the side, facing right, running.
3. prop_robodog_2: the same robot dog leaping forward, front legs stretched out.
```
### Alejandro: ¡JUMPSCARE!
```
1. super_1: Alejandro with an evil grin, holding a flashlight pointed forward.
2. super_2: Alejandro laughing with his arms crossed.
```
### Max: ¡ELECTROCUCIÓN!
```
1. super_1: Max holding a thick electric cable in each hand, the plugs pointed forward, arms extended to the right, crazy grin.
2. super_2: Max celebrating with a fist pump.
```
### Nando: ¡BMW X7!
```
1. super_1: Nando waving goodbye with car keys in his hand.
2. prop_bmw: a large black luxury SUV with no logos or brand text, seen from the side, facing right, with Nando at the wheel (grey hair and suit visible through the window).
```
### Esther: ¡MATCHA LÁSER!
```
1. super_1: Esther drinking from a cup of green matcha latte, eyes closed, relaxed.
2. super_2: Esther pushing both palms forward to the right as if firing a beam (no beam drawn), intense look, hair blown back.
```
### Abdulla: ¡SUJÉTAMELO!
```
1. super_1: Abdulla throwing a huge uppercut, fist high above his head.
2. super_2: Abdulla dusting off his hands, satisfied grin.
```
### Dani: ¡MICROPATO!
```
1. super_1: Dani pulling a small yellow rubber duck out of his jacket and holding it up.
2. prop_duck: a GIANT yellow rubber duck with an orange beak, seen from the side, facing right.
3. prop_duck_2: the same giant duck bending its head down to peck forward, beak open.
```
### Adri: ¡TARTAZO!
```
1. super_1: Adri holding a huge three-tier birthday cake above his head with both arms, about to throw it.
2. prop_cake: a huge three-tier pink and white birthday cake with candles on top, seen from the side.
```
