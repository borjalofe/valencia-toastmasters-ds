import * as SeparatorPrimitive from "@radix-ui/react-separator";
import type { ComponentProps } from "react";

/**
 * One hairline pixel in `--border`, never `--input`: `--input` belongs to
 * control edges (M2-01), not to a rule between blocks. Radix publishes the
 * semantics: `role="none"` while `decorative` is the default, and
 * `role="separator"` with `aria-orientation` when `decorative={false}`. The
 * component writes neither attribute; `decorative` defaults to `true` here
 * because the primitive leaves it undefined, which reads as `false`.
 */
const CLASSES = [
  "shrink-0 bg-border",
  "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
  "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
].join(" ");

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

export type SeparatorProps = ComponentProps<typeof SeparatorPrimitive.Root>;

export function Separator({ className, decorative = true, ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      className={cx(CLASSES, className)}
      {...props}
    />
  );
}
