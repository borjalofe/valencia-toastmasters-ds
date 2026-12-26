"use client";

import {
  OTPInput,
  OTPInputContext,
  type OTPInputProps,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "input-otp";
import { type ComponentPropsWithoutRef, type ReactNode, useContext } from "react";

/**
 * Root classes of the one-time-code field. The invalid and disabled states are
 * published as `data-invalid` and `data-disabled` on the root so the slots read
 * them through the named `otp` group and every part stays a plain div.
 */
const ROOT_CLASSES = "group/otp w-fit";

/**
 * The container of the package is a plain block, so the row of slots comes
 * from this class list: without `flex` the two groups of a split code stack
 * instead of sitting side by side.
 */
const CONTAINER_CLASSES = [
  "flex items-center gap-2",
  "group-data-[disabled=true]/otp:cursor-not-allowed",
].join(" ");

/** The group only lines its slots up; the gap lives on the root. */
const GROUP_CLASSES = "flex items-center gap-2";

/**
 * Token-backed classes of one slot: the border reads `--input`, the surface
 * reads `--background`, the active slot paints `--ring` with the 3 px ring of
 * the rest of the catalogue, the invalid root turns the border to
 * `--destructive` and the disabled root fills with `--muted` and reads
 * `--muted-foreground`. `h-11` keeps the 44 px touch target without a fixed
 * height on the field.
 */
const SLOT_CLASSES = [
  "relative flex h-11 w-10 items-center justify-center rounded-md border border-input bg-background text-base text-foreground transition-[color,box-shadow] outline-none",
  "data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/50",
  "group-data-[invalid=true]/otp:border-destructive",
  "group-data-[disabled=true]/otp:bg-muted group-data-[disabled=true]/otp:text-muted-foreground",
].join(" ");

/** The separator between groups is a short rule that reads `--muted-foreground`. */
const SEPARATOR_CLASSES = "w-3 border-0 border-t border-muted-foreground";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

/**
 * The accessible name is not optional in the type: `InputOTP` accepts
 * `aria-label` or `aria-labelledby` and refuses a call with neither.
 */
type AccessibleName =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-labelledby": string; "aria-label"?: string };

export type InputOTPProps = Omit<
  OTPInputProps,
  "aria-label" | "aria-labelledby" | "children" | "render" | "className" | "defaultValue"
> &
  AccessibleName & {
    children: ReactNode;
    className?: string;
    /**
     * Announces the incomplete code: sets `aria-invalid` on the real input and
     * `data-invalid="true"` on the root, which turns every slot border to
     * `--destructive`.
     */
    invalid?: boolean;
  };

/**
 * One-time-code field on top of the `input-otp` package. There is a single real
 * `<input>` with `inputmode="numeric"` and `autocomplete="one-time-code"`, which
 * is what lets the browser offer the code received by SMS; the slots are a
 * visual projection of its characters and are hidden from assistive technology
 * so the value is read once.
 *
 * `defaultValue` is out of the props because the package forwards it next to
 * its own `value` and React rejects both on the same input. The password
 * manager probe stays off: it measures the layout with `elementFromPoint` on a
 * timer, which jsdom does not implement.
 */
export function InputOTP({
  children,
  className,
  invalid = false,
  disabled = false,
  containerClassName,
  pushPasswordManagerStrategy = "none",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: InputOTPProps) {
  return (
    <div
      data-slot="input-otp"
      data-invalid={invalid ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      className={cx(ROOT_CLASSES, className)}
    >
      <OTPInput
        {...props}
        containerClassName={cx(CONTAINER_CLASSES, containerClassName)}
        disabled={disabled}
        pushPasswordManagerStrategy={pushPasswordManagerStrategy}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-invalid={invalid || undefined}
      >
        {children}
      </OTPInput>
    </div>
  );
}

export type InputOTPGroupProps = ComponentPropsWithoutRef<"div">;

/** Groups adjacent slots so a long code can be split in readable chunks. */
export function InputOTPGroup({ className, ...props }: InputOTPGroupProps) {
  return <div data-slot="input-otp-group" className={cx(GROUP_CLASSES, className)} {...props} />;
}

export type InputOTPSlotProps = ComponentPropsWithoutRef<"div"> & {
  /** Zero-based position of the slot inside the code. */
  index: number;
};

/**
 * Visual slot of one character. It reads the slot state from `OTPInputContext`
 * and publishes `data-active="true"` on the slot that holds the caret, so both
 * the ring and the caret blink follow the real input selection.
 */
export function InputOTPSlot({ index, className, ...props }: InputOTPSlotProps) {
  const context = useContext(OTPInputContext);
  const slot = context.slots?.[index];

  if (!slot) {
    throw new Error("InputOTPSlot index is out of range for the InputOTP maxLength.");
  }

  return (
    <div
      data-slot="input-otp-slot"
      data-active={slot.isActive ? "true" : "false"}
      aria-hidden="true"
      className={cx(SLOT_CLASSES, className)}
      {...props}
    >
      {slot.char}
      {slot.hasFakeCaret ? (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="h-4 w-px animate-pulse bg-foreground motion-reduce:animate-none" />
        </span>
      ) : null}
    </div>
  );
}

export type InputOTPSeparatorProps = ComponentPropsWithoutRef<"hr">;

/**
 * Visual separator between two groups. It is an `<hr>` so the separator role
 * comes from the element itself; it draws `--muted-foreground` and never
 * receives focus.
 */
export function InputOTPSeparator({ className, ...props }: InputOTPSeparatorProps) {
  return (
    <hr data-slot="input-otp-separator" className={cx(SEPARATOR_CLASSES, className)} {...props} />
  );
}

export { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS };
