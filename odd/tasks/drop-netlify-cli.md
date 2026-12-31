# Drop netlify-cli from the devDependencies to clear the audit tree

Tracker: borjalofe/valencia-toastmasters-ds issue #160 ([UPDATE]). Branch: `issue/160-drop-netlify-cli`.
Spec source: the issue body is canonical; `## Specs` quotes its observable criteria verbatim.

## Specs

- S1: «El `package.json` raíz ya no declara `netlify-cli` en `devDependencies` y `pnpm-lock.yaml` no contiene el paquete.»
- S2: «`pnpm-workspace.yaml` ya no lista `netlify-cli` en `allowBuilds`.»
- S3: «`.github/workflows/deploy-storybook.yml` invoca la CLI con una versión fijada y el resto del comando de deploy queda igual.»
- S4: «`pnpm install --frozen-lockfile` sale en 0 y `pnpm audit --audit-level high` informa «No known vulnerabilities found» en el árbol completo; si queda algún aviso de otro origen, se lista con el conteo exacto.»
- S5: «Existe un ADR en estado aceptado que registra la decisión y la alternativa descartada, y `docs/storybook.md` dice cómo se invoca la CLI.»

Exclusions: trigger, checkout del tag, build y el resto del comando de deploy; otras dependencias; `ci.yml`.

## Tasks

- T1 (S1, S2): quitar `netlify-cli` de `devDependencies` y de `allowBuilds`, regenerar el lockfile.
- T2 (S3, S5): invocar la CLI con versión fijada en el workflow, actualizar `docs/storybook.md`, escribir el ADR 0009 y ajustar el test de la guarda.
- T3 (S4): correr la validación del issue, verificador independiente, commit y PR con `Closes #160`.

## Log

- L1 (humano): «perfecto y luego implementas #160» (después de mergear #161).
- L2 (agente, desvío): la forma que sugiere la issue (`pnpm dlx netlify-cli@23.15.1 deploy ...`) falla con `ERR_PNPM_DLX_MULTIPLE_BINS` porque el paquete publica dos binarios (`ntl`, `netlify`). La invocación pineada queda como `pnpm --package=netlify-cli@23.15.1 dlx netlify deploy ...`, verificada con `pnpm --package=netlify-cli@23.15.1 dlx netlify --version` → `netlify-cli/23.15.1 linux-x64 node-v26.13.0`. Se registra en el ADR 0009, en `docs/storybook.md`, en el workflow y en el test de la guarda.
- L3 (agente): validación local: `pnpm install --frozen-lockfile` exit 0; `pnpm audit --audit-level high` exit 0 con 3 avisos moderados de otro origen, todos en `minimatch` (`11.0.15` en `apps__storybook>shadcn>ts-morph>@ts-morph/common>minimatch` y `1.1.4` en `@isaacs/nonrecursive-glob-match` bajo el mismo camino), `dev: true`; de 99 avisos (6 low, 38 moderate, 53 high, 2 critical) a 3 moderate; `pnpm tsc --noEmit` exit 0; `pnpm biome ci` exit 0 con 132 warnings y 1 info; `pnpm vitest run` 38 archivos / 282 tests; `pnpm storybook build` exit 0; test de la guarda 3/3 con la invocación nueva.
- L4 (agente): verificador independiente sobre `0cf7ab7`: S1, S2, S3 y S5 MET; S4 MET con el reparto por aviso sin confirmar (el JSON de `pnpm audit` no trae `advisories`, el conteo y el camino salen del lockfile). Reprodujo el antes/después de la auditoría (99 con `exit 1` en `e5e0eb9` → 3 moderate con `exit 0`) y las dos sondas de `pnpm dlx`. Hallazgo corregido: el ADR 0009 decía «The full-tree audit is clean» y ahora dice que quedan 3 moderate de `minimatch` bajo `apps/storybook > shadcn > ts-morph`, sólo desarrollo. Agregado `tests/deps/drop-netlify-cli.test.ts` (4 tests: S1, S2, S3, S5), RED contra el workflow de `main` (1 fallo) y GREEN con el cambio (4 passed).
