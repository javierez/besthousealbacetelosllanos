// Lo que se pinta en pequeño va en pequeño: el logo, por su copia ligera, y las
// miniaturas de la galería, solo cuando se ven. En la ficha de Cereceda de GO4 el
// móvil pedía al abrir el logo de 679 KB y 37 miniaturas (#3546, 23-dic-2026).
//
//   pnpm tsx src/lib/ficha-ligera-guard.test.ts
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const raiz = join(import.meta.dirname, "..");
// El logo a lo ancho de la portada se pinta a más de 640 px: va con el original.
const EN_GRANDE = new Set(["components/hero-client.tsx"]);
const fallos = readdirSync(raiz, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".tsx") && !EN_GRANDE.has(f))
  .filter((f) => /src=\{logo(Url)?( \?\?[^}]*)?\}/.test(readFileSync(join(raiz, f), "utf8")))
  .map((f) => `${f}: el logo va por imagenLigera()`);

const galeria = readFileSync(join(raiz, "components/property/image-gallery.tsx"), "utf8");
const miniatura = /<img\s+src=\{getThumbUrl[\s\S]*?\/>/.exec(galeria)?.[0] ?? "";
if (!miniatura.includes('loading="lazy"')) fallos.push('image-gallery.tsx: las miniaturas van con loading="lazy"');
if (!galeria.includes("!seCargaYa(")) fallos.push("image-gallery.tsx: las fotos grandes se ocultan hasta que tocan (seCargaYa)");

if (fallos.length > 0) {
  console.error(`✗ La ficha vuelve a pesar de más:\n  ${fallos.join("\n  ")}`);
  process.exit(1);
}
console.log("✅ ficha-ligera-guard: logo ligero y miniaturas al verse");
