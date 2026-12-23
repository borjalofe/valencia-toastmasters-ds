import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import type { ComponentProps } from "react";

/**
 * The group takes no border or fill of its own: it stacks its items and reads
 * the gap from the consumer. Radix renders `role="radiogroup"` on the root and
 * the component restates it, so the role never depends on a wrapper.
 */
const ROOT_CLASSES = "grid gap-2";

/**
 * The item root is the 44 px touch target (`size-11`) that receives focus and
 * holds the roving tabindex; the 18 px circle inside paints every state. The
 * circle reads `--input` for its edge, `--primary` for the edge and the dot
 * when checked, `--ring` for the focus ring, and `--muted` with
 * `--muted-foreground` when disabled.
 */
const ITEM_CLASSES = [
  "group inline-flex size-11 shrink-0 items-center justify-center rounded-full outline-none",
  "disabled:cursor-not-allowed",
].join(" ");

const CIRCLE_CLASSES = [
  "flex size-[18px] items-center justify-center rounded-full border border-input bg-background",
  "group-data-[state=checked]:border-primary",
  "group-focus-visible:border-ring group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50",
  "group-data-[disabled]:border-muted-foreground group-data-[disabled]:bg-muted",
].join(" ");

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

type RadioGroupPrimitiveProps = ComponentProps<typeof RadioGroupPrimitive.Root>;

type RadioGroupNameProps =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-label"?: string; "aria-labelledby": string };

/**
 * A radio group without an accessible name is unusable with a screen reader,
 * so the type requires `aria-label` or `aria-labelledby` at compile time.
 */
export type RadioGroupProps = Omit<RadioGroupPrimitiveProps, "aria-label" | "aria-labelledby"> &
  RadioGroupNameProps;

/**
 * Brand radio group built on `@radix-ui/react-radio-group`. Arrow keys move the
 * focus and the selection together, `Tab` enters the group at the checked item
 * and leaves it in a single stop, and the component adds no `onKeyDown` of its
 * own.
 */
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      role="radiogroup"
      className={cx(ROOT_CLASSES, className)}
      {...props}
    />
  );
}

export function RadioGroupItem({
  className,
  ...props
}: ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cx(ITEM_CLASSES, className)}
      {...props}
    >
      <span data-slot="radio-group-circle" className={CIRCLE_CLASSES}>
        <RadioGroupPrimitive.Indicator
          data-slot="radio-group-indicator"
          className="flex size-full items-center justify-center"
        >
          <span
            data-slot="radio-group-dot"
            className="size-2 rounded-full bg-primary group-data-[disabled]:bg-muted-foreground"
          />
        </RadioGroupPrimitive.Indicator>
      </span>
    </RadioGroupPrimitive.Item>
  );
}

export type RadioGroupItemProps = ComponentProps<typeof RadioGroupPrimitive.Item>;
