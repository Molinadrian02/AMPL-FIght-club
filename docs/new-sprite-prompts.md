# Base sheet prompts for the remaining new fighters
One ready-to-paste prompt per person (base design sheet prompt + CHARACTER DETAILS from `face-prompts.md`). Attach the photo(s) listed, paste the block, save the result as `images/Fotos nuevas/Sprites/<Name>_sprite.png`.

**Also attach `Borja_sprite.png` first** and add this line at the top of the prompt: `Match the drawing style of the first image exactly: same proportions (small head, about 6.5 heads tall), same pixel size, same flat shading, same canvas.` Without it ChatGPT drifts into big heads and finer pixels (see `docs/restyle-prompts.md`).

Then run `python3 tools/pixelize_sheets.py` (needs Pillow + numpy). ChatGPT never draws two sheets alike: some come out on a 4–6 px pixel grid, some painted with gradients and no grid, some on a gradient magenta and a different canvas. The script redraws every sheet the same way into `images/Fotos nuevas/Sprites/norm/`: pure #FF00FF, 1775×885, one art pixel = 5 px, front view 140 art px tall, 32 colours, dark outline. **Attach the `norm/` version** when asking ChatGPT for sheets A–F, so every fighter starts from the same style.

## Arturo
Attach: `Arturo.png`
```
Create a pixel-art character design sheet for a 2D side-view fighting game (like Street Fighter II), based on the person in the attached photos.

CHARACTER
- Recognisably the same person as in the photos: same face shape, hair, facial hair, glasses, skin tone and body build.
- Wearing the outfit described below.

STYLE
- Crisp pixel art: hard square pixels, dark outline around the whole character, 2–3 flat shades per colour, limited palette, the same style as a 16-bit fighting game sprite.
- No anti-aliasing, blur, gradients, glow, effects or shadows.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF. No checkerboard, gradient, floor or shadow. No magenta on the character.
- 4 full-body poses in one row, all the same size, with wide empty space between them, never touching:
  1. standing facing the viewer (front view), relaxed, arms at the sides
  2. standing in side view facing RIGHT, relaxed
  3. fighting stance facing RIGHT: knees bent, front foot forward, both fists up by the chin
  4. victory pose facing the viewer, both arms raised
- No text, labels, titles or frames.
- Large output, at least 2048 px wide.

CHARACTER DETAILS: medium build; rounded face with full cheeks, light skin with warm pink cheeks; very dark brown hair in short tight curls on top, faded short on the sides; thick dark straight eyebrows; brown eyes; short dark beard along the jaw and chin joined to a light moustache; small silver hoop earring in the left ear; big wide smile showing the teeth. Outfit: black T-shirt, dark jeans, white trainers.
```

## Dani
Attach: `Dani.png + Dani_Cuerpo.png`
```
Create a pixel-art character design sheet for a 2D side-view fighting game (like Street Fighter II), based on the person in the attached photos.

CHARACTER
- Recognisably the same person as in the photos: same face shape, hair, facial hair, glasses, skin tone and body build.
- Wearing the outfit described below.

STYLE
- Crisp pixel art: hard square pixels, dark outline around the whole character, 2–3 flat shades per colour, limited palette, the same style as a 16-bit fighting game sprite.
- No anti-aliasing, blur, gradients, glow, effects or shadows.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF. No checkerboard, gradient, floor or shadow. No magenta on the character.
- 4 full-body poses in one row, all the same size, with wide empty space between them, never touching:
  1. standing facing the viewer (front view), relaxed, arms at the sides
  2. standing in side view facing RIGHT, relaxed
  3. fighting stance facing RIGHT: knees bent, front foot forward, both fists up by the chin
  4. victory pose facing the viewer, both arms raised
- No text, labels, titles or frames.
- Large output, at least 2048 px wide.

CHARACTER DETAILS: slim and tall with long legs; wide rounded face with full cheeks and soft jaw, light skin; dark brown medium-length messy wavy hair with loose strands sticking up on top and falling on the forehead, ears partly covered; thick dark-brown slightly arched eyebrows; dark brown slightly narrow eyes with a playful half-closed look; wide nose; very light stubble only on the upper lip and chin; cheeky closed-mouth smirk. Outfit: pink-and-white patterned waistcoat with a stand-up collar, buttoned, over a white shirt with the sleeves rolled up; brown leather lederhosen shorts with cream embroidery; brown shoes; black ring on one finger, thin string bracelet, silver watch.
```

## Esther
Attach: `Esther.png`
```
Create a pixel-art character design sheet for a 2D side-view fighting game (like Street Fighter II), based on the person in the attached photos.

CHARACTER
- Recognisably the same person as in the photos: same face shape, hair, facial hair, glasses, skin tone and body build.
- Wearing the outfit described below.

STYLE
- Crisp pixel art: hard square pixels, dark outline around the whole character, 2–3 flat shades per colour, limited palette, the same style as a 16-bit fighting game sprite.
- No anti-aliasing, blur, gradients, glow, effects or shadows.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF. No checkerboard, gradient, floor or shadow. No magenta on the character.
- 4 full-body poses in one row, all the same size, with wide empty space between them, never touching:
  1. standing facing the viewer (front view), relaxed, arms at the sides
  2. standing in side view facing RIGHT, relaxed
  3. fighting stance facing RIGHT: knees bent, front foot forward, both fists up by the chin
  4. victory pose facing the viewer, both arms raised
- No text, labels, titles or frames.
- Large output, at least 2048 px wide.

CHARACTER DETAILS: slim woman of average height; slim oval face, light skin; long straight dark brown hair with lighter brown ends, past the shoulders, parted in the middle; dark eyebrows, brown eyes; gentle smile. Outfit: black blazer over a white top, black trousers, light pink / beige trainers.
```

## Mario
Attach: `Mario.png`
```
Create a pixel-art character design sheet for a 2D side-view fighting game (like Street Fighter II), based on the person in the attached photos.

CHARACTER
- Recognisably the same person as in the photos: same face shape, hair, facial hair, glasses, skin tone and body build.
- Wearing the outfit described below.

STYLE
- Crisp pixel art: hard square pixels, dark outline around the whole character, 2–3 flat shades per colour, limited palette, the same style as a 16-bit fighting game sprite.
- No anti-aliasing, blur, gradients, glow, effects or shadows.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF. No checkerboard, gradient, floor or shadow. No magenta on the character.
- 4 full-body poses in one row, all the same size, with wide empty space between them, never touching:
  1. standing facing the viewer (front view), relaxed, arms at the sides
  2. standing in side view facing RIGHT, relaxed
  3. fighting stance facing RIGHT: knees bent, front foot forward, both fists up by the chin
  4. victory pose facing the viewer, both arms raised
- No text, labels, titles or frames.
- Large output, at least 2048 px wide.

CHARACTER DETAILS: slim and athletic; oval face with a defined jaw, light olive / tanned skin; very short dark-brown buzz cut, almost shaved on the sides; thick dark eyebrows; brown eyes; round thin black metal glasses; short dark stubble on the jaw, chin and upper lip; small black hoop earrings in both ears; very big open smile showing the teeth. Outfit: white crew-neck T-shirt, shorts (he ALWAYS wears shorts, never trousers), trainers.
```

## Max
Attach: `Max.png`
```
Create a pixel-art character design sheet for a 2D side-view fighting game (like Street Fighter II), based on the person in the attached photos.

CHARACTER
- Recognisably the same person as in the photos: same face shape, hair, facial hair, glasses, skin tone and body build.
- Wearing the outfit described below.

STYLE
- Crisp pixel art: hard square pixels, dark outline around the whole character, 2–3 flat shades per colour, limited palette, the same style as a 16-bit fighting game sprite.
- No anti-aliasing, blur, gradients, glow, effects or shadows.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF. No checkerboard, gradient, floor or shadow. No magenta on the character.
- 4 full-body poses in one row, all the same size, with wide empty space between them, never touching:
  1. standing facing the viewer (front view), relaxed, arms at the sides
  2. standing in side view facing RIGHT, relaxed
  3. fighting stance facing RIGHT: knees bent, front foot forward, both fists up by the chin
  4. victory pose facing the viewer, both arms raised
- No text, labels, titles or frames.
- Large output, at least 2048 px wide.

CHARACTER DETAILS: medium, sturdy build; rounded wide face with full cheeks, light skin with pink cheeks; short brown hair combed up and back, slightly higher at the temples; dark brown eyebrows; brown eyes narrowed by a big smile; short brown beard along the jaw and chin joined to a moustache; very big happy smile showing the teeth. Outfit: navy blue polo shirt, beige chinos, brown shoes.
```

## Mido
Attach: `Mido.png`
```
Create a pixel-art character design sheet for a 2D side-view fighting game (like Street Fighter II), based on the person in the attached photos.

CHARACTER
- Recognisably the same person as in the photos: same face shape, hair, facial hair, glasses, skin tone and body build.
- Wearing the outfit described below.

STYLE
- Crisp pixel art: hard square pixels, dark outline around the whole character, 2–3 flat shades per colour, limited palette, the same style as a 16-bit fighting game sprite.
- No anti-aliasing, blur, gradients, glow, effects or shadows.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF. No checkerboard, gradient, floor or shadow. No magenta on the character.
- 4 full-body poses in one row, all the same size, with wide empty space between them, never touching:
  1. standing facing the viewer (front view), relaxed, arms at the sides
  2. standing in side view facing RIGHT, relaxed
  3. fighting stance facing RIGHT: knees bent, front foot forward, both fists up by the chin
  4. victory pose facing the viewer, both arms raised
- No text, labels, titles or frames.
- Large output, at least 2048 px wide.

CHARACTER DETAILS: medium build; oval face with a rounded jaw, light olive skin; thick wavy black hair combed back with volume on top, medium length on the sides; thick dark straight eyebrows; dark brown eyes; thick black rectangular glasses with chunky frames; straight, fairly long nose; clean-shaven with a light shadow on the jaw; calm face with a small closed smile. Outfit: dark green crew-neck sweater, dark jeans, dark trainers.
```

## Nando
Attach: `Nando.png`
```
Create a pixel-art character design sheet for a 2D side-view fighting game (like Street Fighter II), based on the person in the attached photos.

CHARACTER
- Recognisably the same person as in the photos: same face shape, hair, facial hair, glasses, skin tone and body build.
- Wearing the outfit described below.

STYLE
- Crisp pixel art: hard square pixels, dark outline around the whole character, 2–3 flat shades per colour, limited palette, the same style as a 16-bit fighting game sprite.
- No anti-aliasing, blur, gradients, glow, effects or shadows.

LAYOUT
- Background: one solid flat colour, pure magenta #FF00FF. No checkerboard, gradient, floor or shadow. No magenta on the character.
- 4 full-body poses in one row, all the same size, with wide empty space between them, never touching:
  1. standing facing the viewer (front view), relaxed, arms at the sides
  2. standing in side view facing RIGHT, relaxed
  3. fighting stance facing RIGHT: knees bent, front foot forward, both fists up by the chin
  4. victory pose facing the viewer, both arms raised
- No text, labels, titles or frames.
- Large output, at least 2048 px wide.

CHARACTER DETAILS: medium, solid build, adult look; oval face with a square-ish jaw, light warm skin; short dark brown hair with a little grey, combed up and to the side; dark eyebrows; brown eyes crinkled when smiling; short salt-and-pepper beard (dark with grey) on the jaw, chin and upper lip; big friendly smile showing the teeth. Outfit: light blue button-up shirt with the sleeves a bit rolled, silver watch, navy chinos, brown shoes.
```
