# ADR 0007: Fecha con react-day-picker

- Status: accepted
- Date: 2026-12-27

## Context

El sistema de diseño necesita un calendario en español con selección simple, múltiple y de rango, navegación por teclado y grid ARIA. El issue #37 (M4-06) nombra a `react-day-picker` como la librería de fechas y pide registrar la elección si ningún ADR anterior la cubre. Ningún ADR la cubre.

## Decision

- `react-day-picker` es la única librería de fechas del sistema. Se declara en `packages/ui/package.json` como dependencia de `@vtm/ui`.
- El locale `es` se importa desde `react-day-picker/locale`, que re-exporta el locale de `date-fns`; `packages/ui` no declara `date-fns` como dependencia directa. `date-fns` entra sólo como peer transitivo de `react-day-picker`.
- `Calendar` fija `locale={es}` y `weekStartsOn={1}`, y deja el foco, la navegación por teclado y la selección en la librería. El sistema de diseño aporta los `classNames`, los `data-slot` y los estados con tokens.
- `CalendarDayButton` escribe `aria-current="date"` en el día de hoy desde el modificador `today` y los atributos `data-range-start`, `data-range-end` y `data-range-middle` en rangos. La celda del día conserva el `aria-selected` que escribe la librería.

## Rejected alternatives

- **`dayjs`.** Es liviano, pero no trae un calendario con grid ARIA, roving focus y selección de rango; habría que construir todo eso a mano y mantener la navegación por teclado y los snapshots ARIA.
- **`@internationalized/date` con React Aria.** Cubre calendarios y zonas horarias, pero el issue excluye el manejo de zonas horarias y suma un paquete grande por una sola pantalla.
- **Calendario propio sobre `Intl`.** Evita una dependencia, pero obliga a reimplementar la navegación por teclado, el grid ARIA y los modificadores de rango, justo lo que el issue pide no reescribir.
