import ligeras from "~/lib/imagenes-ligeras.json";

const COPIAS: Record<string, string> = ligeras;

/**
 * La copia ligera de una imagen de la agencia, si el generador la hizo al
 * publicar (scripts/generate-site/imagenes-ligeras.ts). Una imagen cambiada
 * después, o la vista previa del CRM, va con la original. Solo para pintarla en
 * pequeño: iconos, og:image y datos para Google usan siempre la original.
 */
export function imagenLigera<T extends string | null | undefined>(url: T): T | string {
  return url ? (COPIAS[url] ?? url) : url;
}
