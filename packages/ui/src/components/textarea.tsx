import type { TextareaHTMLAttributes } from "react";

/**
 * Token-backed classes of the multi-line field. The border layer matches the
 * input: border `--input`, focus ring `--ring`, invalid border `--destructive`
 * and disabled fill `--muted`. `min-h-22` is the only height class, and
 * `resize-y` allows vertical resizing alone: no horizontal resize, no
 * clipping and no fixed height, so a long value scrolls inside the field.
 */
const TEXTAREA_CLASSES = [
  "flex min-h-22 w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-base outline-none transition-[color,box-shadow]",
  "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
  "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
  "aria-invalid:border-destructive",
  "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50",
  "resize-y md:text-sm",
].join(" ");

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

/**
 * Design-system multi-line field. It renders the native `<textarea>` with no
 * Radix primitive, so every native attribute, the browser's own resizing and
 * the internal scrolling stay available. No autosize and no character counter:
 * those belong to the `field` component.
 */
export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={className ? `${TEXTAREA_CLASSES} ${className}` : TEXTAREA_CLASSES}
      {...props}
    />
  );
}
