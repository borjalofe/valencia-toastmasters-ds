import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import type { ComponentProps } from "react";

/**
 * The root is the 44 px touch target (`size-11`) that receives focus, so the
 * visual box of 18 px can stay centered inside it. The root never paints a
 * border or a fill of its own: every token-backed state lives on the box.
 */
const ROOT_CLASSES = [
  "group inline-flex size-11 shrink-0 items-center justify-center rounded-md outline-none",
  "disabled:cursor-not-allowed",
].join(" ");

/**
 * The box reads `--input` for its edge, `--primary` with `--primary-foreground`
 * for the checked and indeterminate fill, `--ring` for the focus ring and
 * `--muted` with `--muted-foreground` when disabled, without opacity so the
 * contrast stays measurable.
 */
const BOX_CLASSES = [
  "flex size-[18px] items-center justify-center rounded-[4px] border border-input bg-background text-primary-foreground",
  "group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary",
  "group-data-[state=indeterminate]:border-primary group-data-[state=indeterminate]:bg-primary",
  "group-focus-visible:border-ring group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50",
  "group-data-[disabled]:border-muted-foreground group-data-[disabled]:bg-muted group-data-[disabled]:text-muted-foreground",
].join(" ");

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function MinusIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
    </svg>
  );
}

/**
 * Brand checkbox built on `@radix-ui/react-checkbox`. The component writes no
 * `aria-checked` of its own: Radix publishes `mixed` for the indeterminate
 * state and `true`/`false` for the rest. Keyboard behavior (`Tab` reaches the
 * root, `Space` toggles) is Radix and native button behavior.
 */
export function Checkbox({ className, ...props }: ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root data-slot="checkbox" className={cx(ROOT_CLASSES, className)} {...props}>
      <span data-slot="checkbox-box" className={BOX_CLASSES}>
        <CheckboxPrimitive.Indicator
          data-slot="checkbox-indicator"
          className="flex size-full items-center justify-center"
        >
          <CheckIcon className="size-3.5 group-data-[state=indeterminate]:hidden" />
          <MinusIcon className="hidden size-3.5 group-data-[state=indeterminate]:block" />
        </CheckboxPrimitive.Indicator>
      </span>
    </CheckboxPrimitive.Root>
  );
}

export type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root>;
