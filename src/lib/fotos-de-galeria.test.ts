//   pnpm tsx src/lib/fotos-de-galeria.test.ts
import { seCargaYa } from "./fotos-de-galeria";

let mal = 0;
const pide = (actual: number, cargadas: number[], total: number) => {
  const c = Array.from({ length: total }, (_, i) => cargadas.includes(i));
  return c.map((_, i) => i).filter((i) => seCargaYa(i, actual, c, total)).join(",");
};
const ok = (que: string, sale: string, espero: string) => {
  if (sale !== espero) { mal++; console.error(`✗ ${que}: sale [${sale}], esperaba [${espero}]`); }
};
ok("al abrir, solo la primera", pide(0, [], 37), "0");
ok("cargada la primera, sus vecinas (la última, por la flecha atrás)", pide(0, [0], 37), "0,1,36");
ok("al saltar a una lejana, ella y las ya vistas", pide(20, [0, 1, 36], 37), "0,1,20,36");
ok("cargada la lejana, sus vecinas", pide(20, [0, 1, 20, 36], 37), "0,1,19,20,21,36");
ok("en la última, la siguiente es la primera", pide(36, [36], 37), "0,35,36");
ok("una sola foto", pide(0, [0], 1), "0");
ok("dos fotos", pide(1, [1], 2), "0,1");
if (mal) process.exit(1);
console.log("✅ fotos-de-galeria: 7 casos");
