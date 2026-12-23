// El título (h1) nunca entra con animación: hasta que carga el JavaScript no se
// vería, y es lo que Google mide en la nota del móvil. En go4asturias.com tardaba
// 5,4 s con una conexión lenta (#3546, 23-dic-2026). Sin framework.
//
//   pnpm tsx src/lib/titulo-visible-guard.test.ts
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const raiz = join(import.meta.dirname, "..");
const malos = readdirSync(raiz, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".tsx"))
  .filter((f) => /motion\.h1|motion\(\s*["']h1["']/.test(readFileSync(join(raiz, f), "utf8")));

if (malos.length > 0) {
  console.error(`✗ Un h1 con motion no se ve hasta que carga el código. Usa <h1>:\n  ${malos.join("\n  ")}`);
  process.exit(1);
}
console.log("✅ titulo-visible-guard: ningún h1 entra con animación");
