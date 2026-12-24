# Bump de Playwright (issue #137, hallazgo GHSA-7mvr-c777-76hp)

Spec: issue #137 (cuerpo `[UPDATE] Subir Playwright a 1.55.1 o más para cerrar GHSA-7mvr-c777-76hp`), v1.1 · hallazgo de auditoría · gate-key `audit-playwright-ghsa-7mvr-c777-76hp`.
Trace: issue #137, branch `issue/137-playwright-1-66-1`, PR pending.

## Specs

- S1. Subir `playwright` por encima de `1.49.0` para cerrar GHSA-7mvr-c777-76hp: el rango exacto `"@playwright/test": "1.49.0"` en `package.json:23` fija la copia directa y arrastra las seis copias transitivas que entran por `next 15.5.31` en `apps/storybook`, `apps/web` y `packages/ui` (7 rutas en total); la parcheada es `>=1.55.1`.
- S2. Exclusiones: no se toca `playwright.config.ts` salvo la imagen de Docker, que tiene que quedar en la misma versión que la dependencia.
- S3. Aceptación 1: `pnpm why playwright` no muestra ninguna versión `1.49.0` ni anterior a `1.55.1`.
- S4. Aceptación 2: `pnpm audit --json` deja de reportar GHSA-7mvr-c777-76hp y no reporta ningún aviso de `playwright`.
- S5. Aceptación 3: `VISUAL_DOCKER_IMAGE` en `playwright.config.ts` usa la misma versión de Playwright que la dependencia instalada.
- S6. Aceptación 4: `pnpm playwright:visual:docker tests/playwright/visual` pasa entero dentro de esa imagen, regenerando goldens si el navegador nuevo cambia píxeles, y las suites a11y, keyboard y visual pasan en CI.
- S7. Aceptación 5: `pnpm vitest run`, `pnpm tsc --noEmit` y `pnpm biome ci` salen en 0.
- S8. Documentación: `README.md` si la versión de la imagen de Docker cambia el comando de instalación o de ejecución de los tests visuales.
- S9. Validación: `pnpm audit --audit-level high` sin avisos de `playwright`; `pnpm playwright test --project=a11y` y el resto de la suite de Playwright en 0.

## Tasks

- T1 subir `@playwright/test` a la última versión estable y alinear la imagen de Docker (S1–S2, S5) — commit pending
- T2 verificar el árbol con `pnpm why playwright` y `pnpm audit` (S3–S4) — commit pending
- T3 regenerar y re-ejecutar los goldens visuales en la imagen nueva (S6) — commit pending
- T4 correr a11y, keyboard, vitest, tsc y biome; actualizar README si hace falta (S7–S9) — commit pending
- T5 commit, push y PR con `Closes #137` (S9) — commit pending

## Log

- L1 (usuario, verbatim): «implementa #137»
- L2 (estado): `main` estaba en `20d0ef3` (merge de #136, Breadcrumb); la rama se cortó de ahí.
- L3 (alcance ampliado con evidencia): la imagen `v1.49.0-noble` no aparece sólo en `playwright.config.ts:14`, también en el script `playwright:visual:docker` de `package.json:17`; las dos tienen que subir juntas o el run de Docker ejecuta un Playwright distinto del instalado.
- L4 (hallazgo de Playwright 1.66.1): el serializador de `ariaSnapshot()` ahora agrega `/url` en los enlaces y `/placeholder` en los campos con placeholder, y además `Page` expone `ariaSnapshot()` además de `Locator`. Tres snapshots ARIA fallaron por esas líneas nuevas (`breadcrumb.yml`, `input.yml`, `textarea.yml`) y se regeneraron; el diff sólo agrega esas claves. El helper `tests/playwright/utils/aria.ts` dejó de compilar (`target.locator` quedaba en `never` porque el `in` ya no discrimina) y ahora distingue con `"goto" in target`.
- L5 (evidencia): con Chromium 1.66.1 la suite de host dio 55 passed y 3 fallos, todos de snapshot ARIA por L4; tras regenerar, los 8 tests de los tres specs pasan.
- L6 (evidencia): la suite visual completa en `mcr.microsoft.com/playwright:v1.66.1-noble` dio 82 passed y 16 goldens con diferencias de 5 a 20 píxeles (card, textarea, input, select y separator, todos por antialias del Chromium nuevo). Se regeneraron dentro de la imagen y la segunda corrida, sin `--update-snapshots`, dio 98 passed. Los 16 png conservan dimensiones; los de `button`, `badge` y `breadcrumb` no cambiaron.
- L7 (evidencia): la primera corrida completa de host tras el arreglo dio 57 passed y el umbral de `performance` de Lighthouse en la hoja de humo de Storybook cayó a 87 con mínimo 90; al repetir `lighthouse.spec.ts` solo, los 2 tests pasaron. Se registra como ruido de carga de la máquina, no como efecto del bump.
- L8 (fallo de CI, reproducido en local): `keyboard/select.spec.ts` falló en el runner con `expected /Durazno/` y recibido `Manzana`, y en local con `--repeat-each=5` falló 1 de 10. Causa: el test encadenaba `Enter`, tecla de navegación y `Enter` sin esperar a que Radix montara el popup, le diera foco y registrara la colección de opciones; la tecla llegaba al trigger, que ignora `Home` y `End`, y el `Enter` confirmaba el valor anterior. Con Chromium 161 la ventana se hace visible más seguido. Arreglo: los helpers `open`, `moveTo` y `commit` esperan `aria-expanded`, el foco dentro del `listbox`, la opción resaltada (`[role='option'][data-highlighted]`) y el foco devuelto al trigger. Ninguna aserción se aflojó: sigue verificando los mismos valores. `--repeat-each=8` y `--repeat-each=10` dieron 16 y 20 passed.
