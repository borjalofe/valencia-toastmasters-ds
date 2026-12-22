import { cva, type VariantProps } from "class-variance-authority";
import type { LabelHTMLAttributes, ReactNode } from "react";

/**
 * Label classes: text reads `--foreground`, the counter of characters is not
 * this component's job, and the gap between the text and the control is 8 px
 * (`gap-2`) in the row variant.
 */
export const labelVariants = cva(
  "inline-flex items-center text-sm leading-none font-medium text-foreground select-none",
  {
    variants: {
      variant: {
        default: "gap-1",
        row: "gap-2",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type LabelProps = Omit<LabelHTMLAttributes<HTMLLabelElement>, "htmlFor"> &
  VariantProps<typeof labelVariants> & {
    /** Id of the control the label names. Required so the label can never dangle. */
    htmlFor: string;
    /** Adds the visual `*` and the screen-reader text "(obligatorio)". */
    required?: boolean;
    children?: ReactNode;
  };

/**
 * Design-system label over the native `<label>`. `htmlFor` is required in the
 * type, so a label without a control does not compile. With `required` the
 * marker `*` is painted in `--destructive` and hidden from assistive tech,
 * while a `sr-only` "(obligatorio)" carries the meaning into the accessible
 * name. The `row` variant lays the text and the control side by side with 8 px
 * of separation.
 */
export function Label({ htmlFor, required, variant, className, children, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      htmlFor={htmlFor}
      className={labelVariants({ variant, className })}
      {...props}
    >
      {children}
      {required ? (
        <>
          {" "}
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
          <span className="sr-only">(obligatorio)</span>
        </>
      ) : null}
    </label>
  );
}
