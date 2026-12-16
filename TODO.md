# Lo que falta — AMPL FIGHT CLUB

Estado a 16/12/2026. El juego ya funciona con los 14 luchadores: tienen todas sus poses (hojas A–F), un especial y un especial 2 cada uno, y un súper. Las 14 partidas de prueba (CPU contra CPU, a 3 rondas) terminan bien y no hay errores. Lo que falta, de más a menos importante:

## 1. Súper

✅ Hechas las 14 hojas F (16/12/2026): cada súper usa sus poses dibujadas por ChatGPT y sus objetos grandes (contenedor, silla, esfinge, perro robot, todoterreno, pato gigante, tarta). Siguen en código, porque ChatGPT no los dibuja: la planta carnívora (Beatriz), Freddy (Alejandro), R2-D2 (Arturo), y los efectos (monedas, rayos, cables).

- Si alguna pose sale de tamaño raro: el tamaño de cada hoja F está en `tools/sprites.config.js` (`grid:` = píxeles de la imagen por píxel del juego; más grande = más pequeño). El de los objetos grandes, en `PROP_SIZE` (`js/roster.js`).

## 2. Objetos arrojadizos de los especiales

Todo lo que lanzan los especiales está dibujado en código (`ROSTER_PROJ` en `js/roster.js`): escudo VPN, balón de vóley, barrotes, móvil de tapa, café, churros y porras, láser de R2-D2, mascota de Claude Code, pañal y cigüeña, factura, dron, herramientas, coche teledirigido. Se pueden mejorar con una hoja de objetos nueva (`docs/object-prompts.md`, atlas `objetos`).

- ✅ **R2-D2** va siempre rodando detrás de Arturo (dibujado en código, `drawCompanion` en `js/roster.js`) y se le enciende el ojo cuando dispara el láser.
- ✅ **Especial 2:** los segundos especiales inventados se quedan como están.

## 3. Objetos del suelo (uno por amigo)

✅ Hechos los 14 (`ITEMS` en `js/roster.js`), dibujados en código de momento: portátil con VPN (Jaime), balón de vóley (Borja), mancuerna (Mario), calcetines locos (Beatriz), café derramado (Arsany), bocadillo que cura 25 (Mido), sable láser (Arturo), altavoz AC/DC (Al), casco de F1 que da armadura (Max), pañal sucio (Nando), carta de Hacienda (Esther), minidron (Abdulla), caja de herramientas (Dani), trozo de tarta (Adri).

- Falta: dibujarlos con ChatGPT en una hoja de objetos (`docs/object-prompts.md`, atlas `objetos`) para que no sean los dibujos sencillos en código.

## 4. Escenarios

Los 4 escenarios son de los sitios del grupo antiguo: el ático de Marcos, la piscina de Bene, el jardín de Bene al anochecer y el puente (`images/fondos/`, `STAGES` en `js/story.js`).

- **Decidido: escenarios nuevos.** Esperando las fotos de los sitios del grupo nuevo; con ellas preparo los prompts (`docs/stage-prompts.md`) y luego `python3 tools/build_stages.py`. Mientras tanto se quedan los 4 actuales.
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

- ✅ Repo privado creado y subido (`Molinadrian02/AMPL-FIght-club`). Lleva las fotos originales del grupo en `images/Fotos nuevas/`.
- **Ojo:** GitHub Pages en un repo privado solo funciona con un plan de pago (Pro). Con la cuenta gratuita, para jugar online habría que hacer el repo público (y entonces sacar las fotos, `images/Fotos nuevas/`, con `.gitignore`) o jugar en local con `python3 serve.py`.
