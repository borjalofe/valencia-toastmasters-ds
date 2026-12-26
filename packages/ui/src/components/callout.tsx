import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "./button";

/**
 * Plain HTML callout, no Radix primitive and no live region: unlike `alert` it is
 * never dismissed and never announced, so it carries no `role` and no
 * `aria-live`. Each variant paints a light surface with its own ink and a 4 px
 * left rule in the strong colour of the pair; the rest of the border stays 1 px
 * in that same colour. `highlight` puts `--highlight-strong` behind
 * `--highlight-foreground` (the ink pair is 7.80:1): white on that gold is
 * forbidden, so no variant reaches for `--brand-surface-0`.
 *
 * The title is a paragraph and not a heading on purpose: the token stylesheet
 * paints `h1`-`h4` with `--brand-ink-800`, and a direct rule would beat the
 * surface colour inherited from the callout.
 */
export const calloutVariants = cva(
  "relative flex flex-col gap-2 rounded-md border border-l-4 p-4 text-sm",
  {
    variants: {
      variant: {
        info: "border-info bg-info-surface text-info-surface-foreground",
        success:
          "border-success-surface-foreground bg-success-surface text-success-surface-foreground",
        warning: "border-warning-foreground bg-warning text-warning-foreground",
        highlight: "border-highlight bg-highlight-strong text-highlight-foreground",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

export type CalloutProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> &
  VariantProps<typeof calloutVariants> & {
    title?: ReactNode;
    ctaLabel?: string;
    ctaHref?: string;
  };

export function Callout({
  className,
  variant,
  title,
  ctaLabel,
  ctaHref,
  children,
  ...props
}: CalloutProps) {
  const showCta = Boolean(ctaLabel && ctaHref);

  return (
    <div
      data-slot="callout"
      data-variant={variant ?? "info"}
      className={calloutVariants({ variant, className })}
      {...props}
    >
      {title === undefined ? null : (
        <p data-slot="callout-title" className="font-semibold">
          {title}
        </p>
      )}
      <div data-slot="callout-body" className="flex flex-col gap-1">
        {children}
      </div>
      {showCta ? (
        <div data-slot="callout-cta" className="pt-1">
          <Button asChild variant="tertiary">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      ) : null}
    </div>
  );
}
