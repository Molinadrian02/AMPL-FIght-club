# Lo que falta — AMPL FIGHT CLUB

Estado a 15/12/2026. El juego ya funciona con los 14 luchadores: tienen todas sus poses (hojas A–E), un especial y un especial 2 cada uno, y un súper. Las 14 partidas de prueba (CPU contra CPU, a 3 rondas) terminan bien y no hay errores. Lo que falta, de más a menos importante:

## 1. Súper: hojas F (dibujos de ChatGPT)

Ahora mismo cada súper funciona con **dibujos provisionales hechos en código** (`js/roster.js`, `PROP_DRAW`): el luchador usa sus poses de combate y los objetos son dibujos sencillos. Hace falta una hoja F por luchador con sus poses de súper (`super_1…4`) y los objetos grandes (`prop_*`). Plantilla: `docs/super-prompts.md`; súper de cada uno: `docs/roster2-prompts.md`.

| Luchador | Súper | Qué hay que dibujar | Nota |
|---|---|---|---|
| Jaime | ¡DOCKER! cae un contenedor del cielo | poses + contenedor Docker | |
| Borja | ¡SILLAZO! su silla de oficina lo engancha | poses + silla | |
| Mario | ¡CRIPTOLLUVIA! portátil que dispara criptomonedas | poses + portátil + moneda | |
| Beatriz | ¡PLANTA CARNÍVORA! (planta piraña de Mario Bros) | poses | ChatGPT probablemente se niegue con la planta: se queda en código |
| Arsany | ¡ESFINGE! sale del suelo y atropella | poses + esfinge | |
| Mido | ¡PISOTÓN GIGANTE! | poses (se hace gigante) | |
| Arturo | ¡PERRO ROBOT! | poses + perro robot | |
| Alejandro | ¡JUMPSCARE! Freddy de FNAF | poses | ChatGPT probablemente se niegue con Freddy: se queda en código |
| Max | ¡ELECTROCUCIÓN! dos cables | poses + cables | |
| Nando | ¡BMW X7! | poses + coche | |
| Esther | ¡MATCHA LÁSER! | poses (bebiendo, disparando) + matcha | |
| Abdulla | ¡SUJÉTAMELO! Mario o Borja sujetan al rival | poses | el amigo que sujeta ya sale con su sprite |
| Dani | ¡MICROPATO! un pato gigante picotea | poses + pato | |
| Adri | ¡TARTAZO! | poses + tarta gigante | |

Cuando llegue cada hoja: añadir su línea `sheet_F` en `tools/sprites.config.js` (como la tenía el Mario antiguo), reconstruir con `python3 tools/build_sprites.py <id>`, ajustar `PROP_SIZE` y comprobar el súper fotograma a fotograma.

## 2. Objetos arrojadizos de los especiales

Todo lo que lanzan los especiales está dibujado en código (`ROSTER_PROJ` en `js/roster.js`): escudo VPN, balón de vóley, barrotes, móvil de tapa, café, churros y porras, láser de R2-D2, mascota de Claude Code, pañal y cigüeña, factura, dron, herramientas, coche teledirigido. Se pueden mejorar con una hoja de objetos nueva (`docs/object-prompts.md`, atlas `objetos`).

- **R2-D2 (Arturo):** el Excel dice que siempre va con él. Ahora solo sale el láser; falta dibujar al robot a su lado (en código, porque ChatGPT seguramente se niegue).
- **Especial 2:** el Excel solo da un especial por luchador. Los segundos especiales son inventados y provisionales: Jaime se teletransporta (¡CAMBIO DE SERVIDOR!), Borja hace un rodillazo en salto (¡BLOQUEO!), Mario un directo con carrerilla, y el resto lanza su objeto de otra forma (en arco o cayendo del cielo). Decidir si se quedan así o se cambian.

## 3. Objetos del suelo (uno por amigo)

`ITEMS` está vacío (`js/items.js` → se rellena en `js/roster.js`), así que ahora no cae ningún objeto aunque OBJETOS esté en SÍ. Los del grupo antiguo eran mancuerna, balón, botiquín, etc. Hay que decidir uno por cada uno de los 14 (qué es y qué hace). Los efectos ya programados se pueden reutilizar: lanzar y derribar, ralentizar, atar, invertir controles, curar, armadura, trampa en el suelo, coche que va solo.

## 4. Escenarios

Los 4 escenarios son de los sitios del grupo antiguo: el ático de Marcos, la piscina de Bene, el jardín de Bene al anochecer y el puente (`images/fondos/`, `STAGES` en `js/story.js`).

- Decidir si se quedan o se hacen escenarios nuevos de sitios del grupo nuevo: hacen falta fotos y luego fondos de ChatGPT con `docs/stage-prompts.md` y `python3 tools/build_stages.py`.
- Cada escenario tenía un **anfitrión** (el amigo que siempre está en el público). Ahora es `host: null`; poner uno de los 14 en cada uno.
- Cambiar los nombres de los escenarios si dejan de ser «CASA DE MARCOS» / «PARCELA DE BENE».

## 5. Textos y detalles

- Frases de victoria / «cosas que dice»: faltan las de Mario, Abdulla y Dani (y revisar las demás del Excel).
- Pantalla de título: pone «AMPL / FIGHT CLUB»; falta un logo propio si se quiere.
- La CPU es igual para todos (`CPU_AI` en `js/versus.js`); se le podría dar personalidad a cada uno.
- Los colores del recuadro de cada luchador en la pantalla de selección están en `ROSTER_CAST` (`js/roster.js`).
- `docs/GUIDE.md` sigue describiendo al reparto antiguo: actualizarlo.
- El código de proyectiles del reparto antiguo (chancla, gorra, gato, bomba de Isaac, ¡PROTESTO!…) sigue en `Proj` (`js/fight.js`) por si se reutiliza; borrarlo si no se usa.

## 6. Subirlo a GitHub

- Crear el repo **privado** `AMPL-FIGHT-CLUB` en GitHub, conectar el remoto y hacer push. Lleva las fotos originales del grupo en `images/Fotos nuevas/`.
- **Ojo:** GitHub Pages en un repo privado solo funciona con un plan de pago (Pro). Con la cuenta gratuita, para jugar online habría que hacer el repo público (y entonces sacar las fotos, `images/Fotos nuevas/`, con `.gitignore`) o jugar en local con `python3 serve.py`.
