import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Classes shared by every Toggle variant. `min-h-11` keeps the 44 px touch
 * target in `sm`, `default` and `lg`; the sizes only change horizontal padding
 * and text scale. Radix writes `aria-pressed`, `data-state` and
 * `data-disabled`, so pressed and disabled paint through data selectors and
 * the component never declares `aria-pressed` itself.
 */
export const toggleVariants = cva(
  "inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none data-[disabled]:bg-muted data-[disabled]:text-muted-foreground data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "text-foreground hover:bg-muted",
        outline: "border border-input bg-background hover:bg-muted",
      },
      size: {
        sm: "px-2.5 text-xs",
        default: "px-3",
        lg: "px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ToggleRootProps = Omit<
  ComponentPropsWithoutRef<typeof TogglePrimitive.Root>,
  "aria-label" | "children"
>;

/**
 * A Toggle with visible text may keep `aria-label` optional; a Toggle with no
 * children (icon only) requires `aria-label`, so the accessible name cannot
 * disappear by accident.
 */
type ToggleNameProps =
  { children: ReactNode; "aria-label"?: string } | { children?: undefined; "aria-label": string };

export type ToggleProps = ToggleRootProps & VariantProps<typeof toggleVariants> & ToggleNameProps;

/**
 * Design-system toggle: a button with a pressed state, not a form control.
 * Radix owns `aria-pressed`, `data-state` (`on` or `off`) and keyboard
 * activation; this component only adds the token classes and `data-slot`.
 */
export function Toggle(props: ToggleProps) {
  const { className, variant, size, ...rest } = props;

  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={toggleVariants({ variant, size, className })}
      {...rest}
    />
  );
}
