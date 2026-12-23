import * as SwitchPrimitive from "@radix-ui/react-switch";
import type { ComponentProps } from "react";

/**
 * The root is the 44 px touch target (`size-11`) that receives focus and
 * carries `role="switch"`; the track and the thumb inside paint every state.
 * Radix publishes `aria-checked`; the component never writes it.
 */
const ROOT_CLASSES = [
  "group inline-flex size-11 shrink-0 items-center justify-center rounded-full outline-none",
  "disabled:cursor-not-allowed",
].join(" ");

/**
 * Off track reads `--brand-surface-500` and the on track reads `--primary`;
 * the focus ring draws around the track with `--ring`, and the disabled track
 * moves to `--muted` with no opacity so its contrast stays measurable.
 */
const TRACK_CLASSES = [
  "flex h-6 w-10 items-center rounded-full p-1",
  "bg-[var(--brand-surface-500)] group-data-[state=checked]:bg-primary",
  "group-focus-visible:ring-[3px] group-focus-visible:ring-ring/50",
  "group-data-[disabled]:bg-muted",
].join(" ");

/**
 * The 16 px thumb reads `--brand-ink-900` when off and `--primary-foreground`
 * when on, and travels 16 px across the 40 px track.
 */
const THUMB_CLASSES = [
  "block size-4 rounded-full transition-transform",
  "bg-[var(--brand-ink-900)] data-[state=checked]:translate-x-4",
  "group-data-[state=checked]:bg-primary-foreground",
  "group-data-[disabled]:bg-muted-foreground",
].join(" ");

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

export type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root>;

/**
 * Brand switch built on `@radix-ui/react-switch`. It takes no accessible name
 * prop of its own: the name comes from a `Label` bound through `htmlFor`.
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      role="switch"
      className={cx(ROOT_CLASSES, className)}
      {...props}
    >
      <span data-slot="switch-track" className={TRACK_CLASSES}>
        <SwitchPrimitive.Thumb data-slot="switch-thumb" className={THUMB_CLASSES} />
      </span>
    </SwitchPrimitive.Root>
  );
}
