# Fail the deploy job with a clear message when the Netlify values are missing

Tracker: borjalofe/valencia-toastmasters-ds issue #159 ([UPDATE]). Branch: `issue/159-deploy-secret-guard`.
Spec source: the issue body is canonical; `## Specs` quotes its observable strings verbatim.

## Specs

- S1: «El workflow tiene un paso anterior a `Deploy to Netlify` que lee `NETLIFY_SITE_ID` y `NETLIFY_AUTH_TOKEN` de `secrets` y termina con exit 1 y un mensaje `::error::` que nombra el valor faltante cuando alguno está vacío.»
- S2: «Con los dos valores presentes la guarda sale en 0 y el comando `pnpm exec netlify deploy --prod --dir=apps/storybook/storybook-static ...` y el resto del job quedan iguales.»
- S3: «Un run del workflow sin los secretos cargados muestra el mensaje de la guarda en el log y `Deploy to Netlify` no se ejecuta.»
- S4: «`docs/storybook.md` dice que, sin los dos secretos, el job falla en la guarda con ese mensaje.»

Exclusions: credenciales, trigger, checkout del tag, build y comando de deploy; `ci.yml`; los secretos los aporta el humano.

## Tasks

- T1 (S1, S2): paso de guarda en `.github/workflows/deploy-storybook.yml`.
- T2 (S4): párrafo en `docs/storybook.md`.
- T3 (S3): validación local (parseo YAML y el cuerpo de la guarda con las variables vacías y con valores de prueba), verificador independiente, commit y PR con `Closes #159`.

## Log

- L1 (humano): «sí» (acepta seguir con #159, la issue de la guarda de secretos, después de crear #159 y #160 con el publicador).
- L2 (agente): el workflow sólo se dispara con `release: types: [published]` y no tiene `workflow_dispatch`, así que S3 no se puede observar en un run real sin publicar una release; la evidencia es el cuerpo exacto de la guarda ejecutado en local con las dos variables vacías y con valores de prueba, más la posición del paso antes de `Deploy to Netlify` en el mismo job (GitHub corta el job en el primer paso que falla). Se informa como límite.
- L3 (agente): verificador independiente (`gentle-ai-verify`) sobre `d527737`: S1 MET, S2 MET (hunk de 17 líneas agregadas, cero borradas, comando de deploy byte-idéntico), S4 MET con la observación de que el doc no decía que falla el job ni citaba el mensaje literal; S3 UNPROVEN por el límite de L2.
- L4 (agente): corregido el párrafo de `docs/storybook.md` para decir que falla el job y citar el mensaje literal de la anotación. Agregado `tests/workflow/deploy-storybook-guard.test.ts` (proyecto `hook` de vitest): 3 tests que cubren S1, S2 y S4; RED observado contra el workflow de `main` (2 fallos, `expected -1 to be greater than -1`), GREEN con el cambio (3 passed, `Type Errors: no errors`). `pnpm biome ci` en 0 con 130 warnings y 1 info preexistentes.
