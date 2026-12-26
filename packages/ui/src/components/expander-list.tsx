"use client";

import { type ReactNode, useId, useState } from "react";
import { Separator } from "./separator";

/**
 * Own disclosure, no Radix and no accordion: each row is a `<li>` with a real
 * `<button type="button">` that carries `aria-expanded` and `aria-controls`
 * pointing at its panel, and the panel hides with the `hidden` attribute so a
 * closed row leaves the accessibility tree instead of being merely invisible.
 * Several rows can be open at once, there is no URL expansion and no height
 * animation, so nothing to disable under `prefers-reduced-motion: reduce`.
 *
 * `Separator` renders decorative (`role="none"`) between rows: it is a rule,
 * not a boundary in the outline. The shadow pair `--shadow-list` and
 * `--shadow-list-hover` is the row affordance and lives on the button, so the
 * hover follows the clickable surface.
 */
export type ExpanderListItem = {
  title: string;
  content: ReactNode;
};

export type ExpanderListProps = {
  items: readonly ExpanderListItem[];
  /** Indexes of the rows open on first render; any other row starts closed. */
  defaultOpen?: readonly number[];
  className?: string;
};

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

const LIST_CLASSES = "flex w-full flex-col gap-2";
const ROW_CLASSES = "flex flex-col gap-2";
const TRIGGER_CLASSES =
  "flex w-full items-center justify-between gap-4 rounded-md bg-background px-4 py-3 text-left text-sm font-semibold text-foreground shadow-list transition-shadow hover:shadow-list-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
// No display utility on the panel: `flex` would beat the `hidden` attribute, which
// only sets `display: none` from the browser stylesheet. Spacing comes from
// `space-y-2` so the panel stays `display: block` and hides for real.
const PANEL_CLASSES = "space-y-2 px-4 pb-1 text-sm text-foreground";
const MARK_CLASSES = "shrink-0 text-base leading-none";

export function ExpanderList({ items, defaultOpen, className }: ExpanderListProps) {
  const baseId = useId();
  const [openRows, setOpenRows] = useState<ReadonlySet<number>>(() => new Set(defaultOpen ?? []));

  function toggle(index: number) {
    setOpenRows((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <ul data-slot="expander-list" className={cx(LIST_CLASSES, className)}>
      {items.map((item, index) => {
        const open = openRows.has(index);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <li key={item.title} data-slot="expander-list-row" className={ROW_CLASSES}>
            <button
              type="button"
              id={triggerId}
              data-slot="expander-list-trigger"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => toggle(index)}
              className={TRIGGER_CLASSES}
            >
              <span data-slot="expander-list-title">{item.title}</span>
              <span data-slot="expander-list-mark" aria-hidden="true" className={MARK_CLASSES}>
                {open ? "−" : "+"}
              </span>
            </button>
            <div
              id={panelId}
              data-slot="expander-list-panel"
              hidden={!open}
              className={PANEL_CLASSES}
            >
              {item.content}
            </div>
            {index < items.length - 1 ? <Separator /> : null}
          </li>
        );
      })}
    </ul>
  );
}
