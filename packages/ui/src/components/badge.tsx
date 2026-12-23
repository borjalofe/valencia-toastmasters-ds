import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

/**
 * Plain HTML badge, no Radix primitive: the root is a `span` with no `role` and
 * no `onClick`. It is not interactive and cannot be dismissed; a badge that
 * needs a close action is a button with its own accessible name.
 *
 * `label` is the caps eyebrow: the same surface as `outline` plus `uppercase`
 * and `tracking-caps`. White on `--highlight-strong` measures 1.99:1, so no
 * variant pairs a light foreground with that token.
 */
export const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-sm border px-2 py-0.5 text-caption font-medium",
  {
    variants: {
      variant: {
        default: "border-transparent bg-brand-maroon-500 text-[var(--brand-surface-0)]",
        highlight: "border-transparent bg-highlight text-highlight-foreground",
        outline: "border-border bg-transparent text-foreground",
        label: "border-border bg-transparent text-foreground uppercase tracking-caps",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span data-slot="badge" className={badgeVariants({ variant, className })} {...props} />;
}
