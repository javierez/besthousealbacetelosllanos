/**
 * Qué fotos grandes de la galería se piden ya: la que se ve, las que ya se
 * cargaron y, cuando la que se ve ha llegado, las dos de al lado. El resto sigue
 * en el HTML (Google las lee) pero oculto, y así `loading="lazy"` no las pide:
 * apiladas una encima de otra contaban todas como visibles y una ficha de 37
 * fotos bajaba 21 MB en el móvil al abrirse (GO4, #3546, 23-dic-2026).
 */
export function seCargaYa(index: number, actual: number, cargadas: readonly boolean[], total: number): boolean {
  if (index === actual || cargadas[index]) return true;
  if (!cargadas[actual]) return false;
  return index === (actual + 1) % total || index === (actual - 1 + total) % total;
}
