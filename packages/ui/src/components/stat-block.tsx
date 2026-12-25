import type { HTMLAttributes } from "react";
import { Card, type CardProps } from "./card";

/**
 * Plain HTML stat block, no Radix primitive and no state: the figure is text and
 * nothing counts up. The block rests on a `Card`, so the surface and its ink come
 * from `Card`'s variants instead of a colour of this block, and every cell
 * inherits its text colour from the card. The grid lives on the list, not on the
 * card: `cardVariants` is CVA without a class merger, so the card's base `flex`
 * and a `grid` on the same element would fight over the display property.
 */
export type StatBlockStat = {
  value: string;
  label: string;
};

export type StatBlockProps = HTMLAttributes<HTMLDivElement> & {
  stats: readonly StatBlockStat[];
  align?: "left" | "right";
  variant?: CardProps["variant"];
};

const GRID_CLASSES = "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3";
const CELL_CLASSES = "min-w-0 border-t-2 border-primary pt-4";

export function StatBlock({ stats, align = "left", variant, className, ...props }: StatBlockProps) {
  const alignClasses = align === "right" ? "text-right" : "text-left";

  return (
    <Card
      data-slot="stat-block"
      data-align={align}
      variant={variant}
      className={className}
      {...props}
    >
      <ul data-slot="stat-block-list" className={`${GRID_CLASSES} ${alignClasses}`}>
        {stats.map((stat) => (
          <li
            key={`${stat.value}-${stat.label}`}
            data-slot="stat-block-cell"
            className={CELL_CLASSES}
          >
            <p data-slot="stat-block-value" className="font-display text-7xl">
              {stat.value}
            </p>
            <p data-slot="stat-block-label" className="text-sm tracking-wide break-words">
              {stat.label}
            </p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
