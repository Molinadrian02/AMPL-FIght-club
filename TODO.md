# Lo que falta — AMPL FIGHT CLUB

Estado a 17/12/2026. El juego ya funciona con los 14 luchadores: tienen todas sus poses (hojas A–F), un especial y un especial 2 cada uno, y un súper. Las 14 partidas de prueba (CPU contra CPU, a 3 rondas) terminan bien y no hay errores. Lo que falta, de más a menos importante:

✅ **Escenarios del AMPL** (17/12/2026): vestíbulo, laboratorio, parque (la sala grande) y nave, dibujados con ChatGPT a partir de las fotos. Los de antes están comentados. Sin sonido ambiente: solo música o silencio.

✅ **Modo torneo** (17/12/2026): `TORNEO` en el menú. Cada luchador es JUGADOR, CPU o FUERA; cuadro de eliminatorias sorteado (con pases directos si no sois potencia de 2), escenario al azar, pantalla de campeón. Se guarda en el navegador para continuarlo.

✅ **Súper de Arsany nueva** (17/12/2026): ¡FARAÓN!: le cae un rayo, se convierte en faraón con alas y el hacha de Thor, grita «ALL FATHERS» y cae en picado sobre el rival entre rayos (hoja F nueva; la de la esfinge está en `images/sprites/arsany/old/`).

✅ **Súper recargable** (17/12/2026): quita 45 de vida (`SUPER_DMG` en `js/supers.js`) y solo deja K.O. si al rival le quedaba eso o menos; la barra se vacía y se vuelve a cargar (`SUPER_CHARGE` 1.4, más o menos uno por ronda). Todo K.O. da la ronda a alguien, también un K.O. justo al acabar el tiempo.

✅ **Max rediseñado** (17/12/2026): gafas redondas, barba, camiseta azul marino, vaqueros y zapatillas. Sus 6 hojas A–F se rehicieron con ChatGPT a partir de `images/Fotos nuevas/Sprites/Max_sprite.png`. El diseño anterior (chaqueta de F1) está guardado en `images/sprites/max/old/`.

## 1. Súper

✅ Hechas las 14 hojas F (16/12/2026): cada súper usa sus poses dibujadas por ChatGPT y sus objetos grandes (contenedor, silla, esfinge, perro robot, todoterreno, pato gigante, tarta). Siguen en código, porque ChatGPT no los dibuja: la planta carnívora (Beatriz), Freddy (Alejandro), R2-D2 (Arturo), y los efectos (monedas, rayos, cables).

- Si alguna pose sale de tamaño raro: el tamaño de cada hoja F está en `tools/sprites.config.js` (`grid:` = píxeles de la imagen por píxel del juego; más grande = más pequeño). El de los objetos grandes, en `PROP_SIZE` (`js/roster.js`).

## 2. Objetos arrojadizos de los especiales

✅ Dibujados con ChatGPT (hoja `images/objetos/sheet_P1.png`, 17/12/2026): escudo VPN, móvil de tapa, vaso de café, churro, porra, factura, llave inglesa, martillo, destornillador, coche teledirigido y la cigüeña. Siguen en código (son efectos o ChatGPT no los dibuja): el chorro de café, los barrotes, el láser, la mascota de Claude Code, la bomba del dron y los balones.

- ✅ **R2-D2** va siempre rodando detrás de Arturo (dibujado en código, `drawCompanion` en `js/roster.js`) y se le enciende el ojo cuando dispara el láser.
- ✅ **Especial 2:** los segundos especiales inventados se quedan como están.

## 3. Objetos del suelo (uno por amigo)

✅ Hechos los 14 (`ITEMS` en `js/roster.js`): portátil con VPN (Jaime), balón de vóley (Borja), mancuerna (Mario), calcetines locos (Beatriz), café derramado (Arsany), bocadillo que cura 25 (Mido), sable láser (Arturo), altavoz AC/DC (Al), casco de F1 que da armadura (Max), pañal sucio (Nando), carta de Hacienda (Esther), minidron (Abdulla), caja de herramientas (Dani), trozo de tarta (Adri).

- ✅ Dibujados con ChatGPT (hoja `images/objetos/sheet_I1.png`, 17/12/2026). El balón de vóley sigue siendo la pelota dibujada en código.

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
- ✅ `docs/GUIDE.md` actualizado al reparto nuevo.
- ✅ Los proyectiles del reparto antiguo (chancla, gorra, gato, bomba de Isaac, ¡PROTESTO!…) están comentados en `Proj` (`js/fight.js`, `[OLD CHARS]`).

## 6. Subirlo a GitHub

- ✅ Repo privado creado y subido (`Molinadrian02/AMPL-FIght-club`). Lleva las fotos originales del grupo en `images/Fotos nuevas/`.
- **Ojo:** GitHub Pages en un repo privado solo funciona con un plan de pago (Pro). Con la cuenta gratuita, para jugar online habría que hacer el repo público (y entonces sacar las fotos, `images/Fotos nuevas/`, con `.gitignore`) o jugar en local con `python3 serve.py`.
