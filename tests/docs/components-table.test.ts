import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/** La tabla de `docs/components.md` se renderiza en GitHub: una barra suelta corre las celdas. */
const TABLA = readFileSync(resolve(__dirname, "../../docs/components.md"), "utf8");

function celdas(linea: string): string[] {
  return linea.split("|").slice(1, -1);
}

describe("docs/components.md", () => {
  it("keeps five cells in every row of the components table", () => {
    const filas = TABLA.split("\n").filter((linea) => linea.startsWith("|"));
    const encabezado = celdas(filas[0] ?? "");
    expect(encabezado).toHaveLength(5);

    for (const fila of filas.slice(2)) {
      expect(celdas(fila), fila.slice(0, 48)).toHaveLength(encabezado.length);
    }
  });
});
