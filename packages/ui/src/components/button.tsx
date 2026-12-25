import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ElementType } from "react";

/**
 * Classes the button shares in every variant and size. Token-backed utilities
 * come from @vtm/tokens/theme.css: the shape, the focus ring and the disabled
 * state stay on the design system instead of a local palette.
 */
export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-border bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        tertiary:
          "border border-tertiary-border bg-tertiary text-tertiary-foreground hover:bg-tertiary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-link underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-6",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    /** Renders the child element as the button, without a nested `<button>`. */
    asChild?: boolean;
  };

/**
 * Design-system button. `variant` and `size` pick the CVA classes and
 * `className` is appended by CVA, so a caller can add layout without losing
 * the variant. `asChild` hands `data-slot="button"` and the classes to the
 * child, which is the way to make a link that looks like a button.
 */
export function Button({ className, variant, size, asChild = false, type, ...props }: ButtonProps) {
  const Component: ElementType = asChild ? Slot : "button";

  return (
    <Component
      data-slot="button"
      className={buttonVariants({ variant, size, className })}
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    />
  );
}
