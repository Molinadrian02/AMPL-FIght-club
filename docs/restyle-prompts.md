# Restyle prompts: make every base sheet match Borja

`images/Fotos nuevas/Sprites/Borja_sprite.png` is the style reference. Abdulla, Adri, Al, Arsany, Beatriz and Borja already match it. These didn't (2026-12-09). Every person now has one final `<Name>_sprite.png`; the rejected versions are in `Sprites/old/`.

| Person | Problem | Redo from | Done |
|---|---|---|---|
| Nando | big head, cartoon face, finer detail | `Nando_sprite_v3.png` + `Nando.png` | ✅ `Nando_sprite.png` |
| Mario | big head (v1), painted look (v2, v3) | `Mario_sprite_v3.png` + `Mario.png` | ✅ `Mario_sprite.png` |
| Esther | smaller figure, different rendering | `Esther_sprite_v2.png` + `Esther.png` | ✅ `Esther_sprite.png` |
| Mido | painted look, gradients | `Mido_sprite_v5.png` (outfit) + `Mido_Instagram.png` (cropped to the circle) | ✅ `Mido_sprite.png` |
| Jaime | pixels much bigger than the rest | `jaime_sprite.png` + `jaime.png` | ✅ `Jaime_sprite.png` |

## How

1. New ChatGPT chat. Attach **three images, in this order**: `Borja_sprite.png`, the person's current sheet, the person's photo.
2. Paste the prompt below, replacing `<NAME>`.
3. Save as `images/Fotos nuevas/Sprites/<Name>_sprite_v<next>.png`, then run `python3 tools/pixelize_sheets.py`.

If it still comes out big-headed, reply: `The head is too big. Make it the same size relative to the body as in image 1.`

```
Redraw the character sheet in IMAGE 2 so it matches the drawing style of IMAGE 1 exactly. IMAGE 3 is a photo of the real person (<NAME>), use it for the face.

MATCH IMAGE 1 IN EVERYTHING EXCEPT WHO THE PERSON IS
- Same proportions: realistic adult body, about 6.5 heads tall. The head is SMALL, the same size relative to the body as in image 1. Not chibi, not big-headed, not cartoon.
- Same pixel size: the pixels must be exactly as big as in image 1 (the figure is about 150 pixels tall in "art pixels"). Do not use smaller, finer pixels.
- Same rendering: flat colours with 2-3 shades each, hard dark outline, simple face (small eyes, simple mouth), no soft shading, no gradients, no painterly detail.
- Same canvas: same width and height as image 1, same figure size, same spacing between figures, feet on the same line.
- Same background: one flat pure magenta #FF00FF, no gradient, no shadow, no floor.

KEEP FROM IMAGE 2 / IMAGE 3
- The person: face, hair, beard, glasses, skin tone, body build.
- The outfit from image 2.

LAYOUT (same as image 1)
4 full-body poses in one row: 1. front view relaxed, 2. side view facing RIGHT, 3. fighting stance facing RIGHT with fists up by the chin, 4. victory pose front view with both arms raised.
No text, labels or frames.
