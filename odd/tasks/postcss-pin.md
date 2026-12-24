# Piso de postcss 8.5.23 (issue #138, hallazgo GHSA-6g55-p6wh-862q)

Spec: issue #138 (cuerpo `[UPDATE] Sacar postcss 8.4.31 del árbol de next 15.5.31 con un piso 8.5.23`), v1.1 · hallazgo de auditoría · gate-key `audit-postcss-next-8.4.31`.
Trace: issue #138, branch `issue/138-postcss-8-5-35`, PR pending.

## Specs

- S1. Alcance: sacar `postcss 8.4.31` del árbol, que entra como dependencia transitiva de `next@15.5.31` en `apps/storybook`, `apps/web` y `packages/ui` (6 rutas). Cuatro avisos comparten el mismo paquete y la misma ruta, y el piso más alto los cierra todos: `>=8.5.23`. El árbol ya tiene `postcss 8.5.35` en otras ramas (`@tailwindcss/postcss`, `vite`, `shadcn`), así que el objetivo es unificar en ese piso, con un override de pnpm o subiendo `next` cuando traiga un `postcss` parcheado.
- S2. Exclusiones: no se toca la versión de `next` si el override alcanza; si el override no alcanza, se sube `next` sólo en las dos apps y se registra la decisión en la issue.
- S3. Aceptación 1: `pnpm why postcss` no muestra ninguna versión `8.4.31` ni menor a `8.5.23`.
- S4. Aceptación 2: `pnpm audit --json` no reporta GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849, GHSA-qx2vq-qp2m-jg93 ni GHSA-fxqj-rqcc-2cmp.
- S5. Aceptación 3: `pnpm next build`, `pnpm storybook build` y `pnpm vitest run` pasan con el override aplicado.
- S6. Aceptación 4: `pnpm tsc --noEmit` y `pnpm biome ci` salen en 0.
- S7. Evidencia esperada: salida de `pnpm why postcss` y de `pnpm audit --json` filtrada por `postcss`, más los builds y la suite.
- S8. Documentación: `README.md` sólo si el override cambia cómo se instala o se construye el proyecto; si no, la bitácora de la issue.
- S9. Validación: `pnpm audit --audit-level high` sin avisos de `postcss`; `pnpm next build` y `pnpm storybook build` en 0.

## Tasks

- T1 declarar el override de pnpm para `postcss` y resolver el árbol (S1–S2) — commit pending
- T2 verificar `pnpm why postcss` y `pnpm audit` (S3–S4) — commit pending
- T3 correr `next build`, `storybook build`, vitest, tsc y biome; documentar si cambia el README (S5–S6, S8) — commit pending
- T4 commit, push y PR con `Closes #138` (S9) — commit pending

## Log

- L1 (usuario, verbatim): «continúa con #138»
- L2 (estado): `main` estaba en `d07f7c3` (merge del PR #139, bump de Playwright); la rama se cortó de ahí.
- L3 (decisión): pnpm 11 dejó de leer `pnpm.overrides` en `package.json` (avisa: "The pnpm field in package.json is no longer read by pnpm. The following keys were ignored: pnpm.overrides"), así que el override va en `pnpm-workspace.yaml`, que es donde pnpm 11 lee los settings: `overrides: postcss: 8.5.35`. Ese archivo queda como el único manifest tocado, además del lockfile.
- L4 (evidencia): tras el override, `pnpm why postcss` muestra sólo `postcss@8.5.35` (salió `8.4.31` que entraba por `next@15.5.31` en 6 rutas) y `pnpm audit --audit-level high` responde "No known vulnerabilities found" (0 avisos de `postcss`; también desaparecieron los de Playwright, ya cerrados en #137).
- L5 (evidencia): una corrida de `pnpm test` en paralelo con los builds falló 3 tests de un archivo; repetida con la máquina libre dio 21 archivos / 168 tests en verde dos veces, así que se atribuye a la contención de CPU y no al override.
- L6 (evidencia): `pnpm --filter web build` (next build) y `pnpm --filter @vtm/storybook build` salen en 0 con el override; se agregó un comentario en `pnpm-workspace.yaml` para que el pin explique su motivo.
- L7 (README): no cambia cómo se instala ni se construye el proyecto, así que no se toca; el motivo del pin queda en el comentario de `pnpm-workspace.yaml` y en la issue.
