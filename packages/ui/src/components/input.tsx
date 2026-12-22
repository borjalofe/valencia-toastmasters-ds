import type { InputHTMLAttributes } from "react";

/**
 * Token-backed classes of the field: the border reads `--input`, the fill reads
 * `--background`, the focus ring reads `--ring` and the invalid border reads
 * `--destructive`. `min-h-11` is the only height class so the field always
 * clears the 44 px touch target.
 */
const INPUT_CLASSES = [
  "flex min-h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-base outline-none transition-[color,box-shadow]",
  "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
  "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
  "aria-invalid:border-destructive",
  "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50",
  "md:text-sm",
].join(" ");

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

/**
 * Design-system text field. It renders the native `<input>` with no Radix
 * primitive, so every native attribute and the browser's own behavior stay
 * available. `aria-invalid` turns the border destructive and keeps the focus
 * ring, and `disabled` fills the field with `--muted`.
 */
export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      data-slot="input"
      type={type}
      className={className ? `${INPUT_CLASSES} ${className}` : INPUT_CLASSES}
      {...props}
    />
  );
}
