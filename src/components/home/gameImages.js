// ─── Imágenes de fondo — hero gaming marquee ─────────────────────────────────
//
// CÓMO AÑADIR MÁS:
//   1. Guarda el archivo en   /public/games/
//   2. Añade la ruta al array
//
// FORMATO RECOMENDADO:  .avif (mejor compresión) o .webp
// RESOLUCIÓN IDEAL:     1280×720 px  (16:9)
// CANTIDAD ACTUAL:      30 imágenes (repartidas en 3 filas automáticamente)
//
// El orden importa: las filas se rotan por n/3 posiciones,
// así que intercalar juegos oscuros/coloridos da mejor resultado visual.

export const GAME_IMAGES = [
  // — Fila 1 arranca aquí (posición 0) ————————————————————————
  "/games/firewatch.avif",
  "/games/eldenring.avif",
  "/games/zelda.avif",
  "/games/silenthill.avif",
  "/games/stray.avif",
  "/games/hollowknight.avif",
  "/games/animalcrossing.avif",
  "/games/tlou2.avif",
  "/games/cuphead.avif",
  "/games/ghostoftsushima.avif",
  // — Fila 2 arranca aquí (posición 10) ———————————————————————
  "/games/disco.avif",
  "/games/godofwar.avif",
  "/games/outerwilds.avif",
  "/games/ds2.avif",
  "/games/ratchet.avif",
  "/games/hellblade.avif",
  "/games/nomassky.avif",
  "/games/control.avif",
  "/games/horizon.avif",
  "/games/plague.avif",
  // — Fila 3 arranca aquí (posición 20) ———————————————————————
  "/games/spiderman2.avif",
  "/games/rdd2.avif",
  "/games/forza5.avif",
  "/games/finalfantasy.avif",
  "/games/ridersrepublic.avif",
  "/games/ittakestwo.avif",
  "/games/gtav.avif",
  "/games/indiana.avif",
  "/games/asssasins.avif",
  "/games/skate.avif",
];
