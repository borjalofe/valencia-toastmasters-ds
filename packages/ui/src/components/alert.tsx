import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactNode } from "react";

/**
 * Plain HTML alert, no Radix primitive. Each variant applies its token pair:
 * `info-surface`, `success-surface`, `warning` and, for `destructive`, the
 * `destructive` token on border and text. The role is derived from the
 * variant, so an author never has to remember which one interrupts.
 */
export const alertVariants = cva(
  "relative flex w-full items-start gap-3 rounded-md border p-4 text-sm",
  {
    variants: {
      variant: {
        info: "border-transparent bg-info-surface text-info-surface-foreground",
        success: "border-transparent bg-success-surface text-success-surface-foreground",
        warning: "border-transparent bg-warning text-warning-foreground",
        destructive: "border-destructive bg-background text-destructive",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

/**
 * An icon announces itself as an image or not at all: an icon without
 * `iconLabel` is a decorative glyph, so the type forbids that shape instead of
 * shipping an unnamed `role="img"`.
 */
type AlertIconProps =
  { icon?: undefined; iconLabel?: undefined } | { icon: ReactNode; iconLabel: string };

export type AlertProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof alertVariants> &
  AlertIconProps;

export function Alert({ className, variant, icon, iconLabel, children, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      role={variant === "destructive" ? "alert" : "status"}
      className={alertVariants({ variant, className })}
      {...props}
    >
      {icon === undefined ? null : (
        <span
          data-slot="alert-icon"
          role="img"
          aria-label={iconLabel}
          className="mt-0.5 flex size-4 shrink-0 items-center justify-center [&>svg]:size-4"
        >
          {icon}
        </span>
      )}
      <div data-slot="alert-content" className="flex flex-col gap-1">
        {children}
      </div>
    </div>
  );
}

export type AlertTitleProps = HTMLAttributes<HTMLHeadingElement>;

export function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <h5
      data-slot="alert-title"
      className={className ? `font-medium leading-snug ${className}` : "font-medium leading-snug"}
      {...props}
    />
  );
}

export type AlertDescriptionProps = HTMLAttributes<HTMLDivElement>;

export function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      className={className ? `leading-relaxed ${className}` : "leading-relaxed"}
      {...props}
    />
  );
}
