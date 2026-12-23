import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

/**
 * Plain HTML card, no Radix primitive. The card rests flat: the elevation lives
 * only in `hover:`, where `--shadow-card` and a 2 px lift combine. `navy` reads
 * `--info` with `--info-foreground` and carries that foreground into the
 * description through a descendant utility. A `group-data` selector would lose
 * the tie: Tailwind wraps `.group` in `:where()`, so its specificity equals the
 * muted description class and source order decides. The descendant variant adds
 * one attribute selector and wins on specificity without a client component.
 */
export const cardVariants = cva(
  "flex flex-col gap-4 rounded-lg border p-4 text-sm transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-card",
  {
    variants: {
      variant: {
        default: "border-border bg-background text-foreground",
        navy: "border-info bg-info text-info-foreground [&_[data-slot=card-description]]:text-info-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type CardProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>;

export function Card({ className, variant, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-variant={variant ?? "default"}
      className={cardVariants({ variant, className })}
      {...props}
    />
  );
}

export type CardHeaderProps = HTMLAttributes<HTMLDivElement>;

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={className ? `grid gap-1 ${className}` : "grid gap-1"}
      {...props}
    />
  );
}

export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>;

/**
 * The tokens stylesheet gives `h3` its own ink colour, and a direct rule beats
 * an inherited one, so the title declares `text-inherit` to follow the card
 * surface: `--foreground` on default and `--info-foreground` on navy.
 */
export function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3
      data-slot="card-title"
      className={
        className
          ? `font-semibold leading-snug text-inherit ${className}`
          : "font-semibold leading-snug text-inherit"
      }
      {...props}
    />
  );
}

export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      data-slot="card-description"
      className={className ? `text-muted-foreground ${className}` : "text-muted-foreground"}
      {...props}
    />
  );
}

export type CardContentProps = HTMLAttributes<HTMLDivElement>;

export function CardContent({ className, ...props }: CardContentProps) {
  return <div data-slot="card-content" className={className} {...props} />;
}

export type CardFooterProps = HTMLAttributes<HTMLDivElement>;

export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={className ? `flex items-center gap-2 ${className}` : "flex items-center gap-2"}
      {...props}
    />
  );
}
