import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";

/**
 * Classes of the wrapper that owns the field box: `--input` on all four sides,
 * `--background` on the fill, `--ring` with a 2 px offset while the native
 * select holds focus, `--destructive` when the control is invalid and
 * `--muted` with `--muted-foreground` while it is disabled. `min-h-11` is the
 * only height class so the field always clears the 44 px touch target.
 */
const ROOT_CLASSES = [
  "relative flex min-h-11 w-full min-w-0 items-center rounded-md border border-input bg-background transition-[color,box-shadow]",
  "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 focus-within:ring-offset-2 focus-within:ring-offset-background",
  "data-[invalid=true]:border-destructive",
  "data-[disabled=true]:cursor-not-allowed data-[disabled=true]:bg-muted data-[disabled=true]:text-muted-foreground",
].join(" ");

/**
 * Classes of the real `<select>`. `appearance-none` removes the platform arrow
 * so the only chevron is the one drawn by `NativeSelect`; `pr-9` is the padding
 * up to that chevron and the border, background and ring stay on the wrapper
 * so the ring never paints twice.
 */
const SELECT_CLASSES = [
  "min-h-11 w-full min-w-0 appearance-none border-0 bg-transparent py-2 pr-9 pl-3 text-base text-foreground outline-none",
  "disabled:cursor-not-allowed disabled:text-muted-foreground",
  "md:text-sm",
].join(" ");

/**
 * The chevron is decorative: it never receives pointer events, so the click
 * reaches the select underneath, and it stays out of the accessibility tree
 * because the select already announces itself.
 */
const CHEVRON_CLASSES =
  "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 opacity-60";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

export type NativeSelectProps = ComponentPropsWithoutRef<"select">;

/**
 * Design-system native select. It wraps a real `<select>`, so keyboard
 * handling, typeahead and screen-reader announcements are the browser's own
 * and the field keeps working without JavaScript. The list is drawn by the
 * operating system, so the popup consumes neither `--popover` nor `--accent`:
 * use `select` from M2 when the options need design-system styling inside the
 * page, and this component for no-JS forms and long lists on mobile.
 *
 * `aria-invalid="true"` puts `data-invalid` on the wrapper and paints its
 * border with `--destructive`; `disabled` puts `data-disabled` and fills the
 * wrapper with `--muted`.
 */
export function NativeSelect({ className, ...props }: NativeSelectProps) {
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
  const disabled = Boolean(props.disabled);

  return (
    <div
      data-invalid={invalid ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      className={ROOT_CLASSES}
    >
      <select data-slot="native-select" className={cx(SELECT_CLASSES, className)} {...props} />
      <ChevronDown aria-hidden="true" className={CHEVRON_CLASSES} />
    </div>
  );
}

export type NativeSelectOptionProps = ComponentPropsWithoutRef<"option">;

/** One option of a `NativeSelect`; renders the native `<option>`. */
export function NativeSelectOption({ ...props }: NativeSelectOptionProps) {
  return <option data-slot="native-select-option" {...props} />;
}

export type NativeSelectOptGroupProps = ComponentPropsWithoutRef<"optgroup">;

/** A group of options of a `NativeSelect`; renders the native `<optgroup>`. */
export function NativeSelectOptGroup({ ...props }: NativeSelectOptGroupProps) {
  return <optgroup data-slot="native-select-optgroup" {...props} />;
}
