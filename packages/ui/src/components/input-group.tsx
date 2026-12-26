"use client";

import { cva, type VariantProps } from "class-variance-authority";
import {
  type ComponentProps,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Button, type ButtonProps } from "./button";
import { Input, type InputProps } from "./input";
import { Textarea, type TextareaProps } from "./textarea";

/**
 * Input group composition over the M2 fields. The wrapper owns the field
 * border and the focus ring: `--input` on all four sides, `--ring` with a 2 px
 * offset while anything inside holds focus, `--destructive` when an inner
 * control declares `aria-invalid="true"` and `--muted` with
 * `--muted-foreground` while an inner control is disabled. The inner `Input`,
 * `Textarea` and `Button` keep their own behavior and lose only the border and
 * the ring, so the ring never paints twice.
 *
 * Tokens: `--input` on the wrapper border and on the addon separator,
 * `--background` on the fill, `--ring` on the group ring, `--destructive` on
 * the invalid border, `--muted` and `--muted-foreground` on the disabled
 * state, `--muted-foreground` on addon text. `--border` is never used: it
 * groups content and cannot delimit a field.
 */
const INPUT_GROUP_CLASSES = [
  "flex min-h-11 w-full min-w-0 items-stretch rounded-md border border-input bg-background transition-[color,box-shadow]",
  "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 focus-within:ring-offset-2 focus-within:ring-offset-background",
  "data-[invalid=true]:border-destructive",
  "has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-muted has-[:disabled]:text-muted-foreground",
].join(" ");

/**
 * Classes the group hands to its inner controls. This package does not depend
 * on `tailwind-merge`, so the overrides use the important modifier: the
 * control's own `border`, ring and disabled fill come from M2 and must never
 * win over the wrapper. `flex-1` keeps the control filling the room the addons
 * leave. `--border` is not used here either.
 */
const INPUT_GROUP_CONTROL_CLASSES = [
  "flex-1 rounded-none! border-0! bg-transparent! ring-0!",
  "focus-visible:border-0! focus-visible:ring-0!",
  "aria-invalid:border-0!",
  "disabled:bg-transparent! disabled:opacity-100!",
].join(" ");

type InputGroupContextValue = {
  setInvalid: (invalid: boolean) => void;
};

const InputGroupContext = createContext<InputGroupContextValue | null>(null);

/**
 * Publishes `aria-invalid` from an inner control to the wrapper, which flips
 * to `data-invalid="true"` and paints the border with `--destructive`. The
 * registration is cleaned up on unmount, so removing the invalid control
 * returns the wrapper to its normal border.
 */
function useInputGroupInvalid(ariaInvalid: InputProps["aria-invalid"]): void {
  const context = useContext(InputGroupContext);
  const invalid = ariaInvalid === true || ariaInvalid === "true";

  useEffect(() => {
    if (!context || !invalid) {
      return;
    }
    context.setInvalid(true);
    return () => context.setInvalid(false);
  }, [context, invalid]);
}

export type InputGroupProps = ComponentProps<"div">;

/**
 * Wrapper of the group. It paints the only border and the only focus ring, and
 * it publishes `data-invalid="true"` while an inner control is invalid. The
 * minimum height is 44 px and there is no fixed height, so a group holding a
 * `InputGroupTextarea` grows with the control.
 */
export function InputGroup({ className, children, ...props }: InputGroupProps) {
  const [invalid, setInvalid] = useState(false);
  const context = useMemo<InputGroupContextValue>(() => ({ setInvalid }), []);

  return (
    <InputGroupContext.Provider value={context}>
      <div
        data-slot="input-group"
        data-invalid={invalid ? "true" : undefined}
        className={className ? `${INPUT_GROUP_CLASSES} ${className}` : INPUT_GROUP_CLASSES}
        {...props}
      >
        {children}
      </div>
    </InputGroupContext.Provider>
  );
}

/**
 * Addon classes. `align` decides the side and the inner separator: an
 * `inline-start` addon sits before the control with a right border, an
 * `inline-end` addon sits after it with a left border. Both borders read
 * `--input`, never `--border`.
 */
export const inputGroupAddonVariants = cva(
  "flex shrink-0 items-center gap-2 border-input text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first border-r pl-3",
        "inline-end": "order-last border-l pr-3",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

export type InputGroupAddonProps = ComponentProps<"div"> &
  VariantProps<typeof inputGroupAddonVariants>;

/**
 * Addon of the group: the prefix or the suffix that holds text or a button.
 * It never paints a border on the outer edges, only the separator that meets
 * the control, and it carries `data-align` so the layout can be inspected.
 */
export function InputGroupAddon({ className, align, ...props }: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align ?? "inline-start"}
      className={inputGroupAddonVariants({ align, className })}
      {...props}
    />
  );
}

const INPUT_GROUP_BUTTON_BASE_CLASSES = "shadow-none focus-visible:border-0! focus-visible:ring-0!";

/**
 * Sizes of the button inside an addon. `Button` paints its own size classes
 * and this package does not depend on `tailwind-merge`, so the group sizes
 * override the button ones with the important modifier.
 */
export const inputGroupButtonVariants = cva(INPUT_GROUP_BUTTON_BASE_CLASSES, {
  variants: {
    size: {
      xs: "h-6! gap-1! rounded-sm! px-2! text-xs!",
      sm: "h-8! gap-1.5! rounded-md! px-2.5! text-xs!",
      "icon-xs": "size-6! rounded-sm! p-0!",
      "icon-sm": "size-8! rounded-md! p-0!",
    },
  },
  defaultVariants: {
    size: "xs",
  },
});

export type InputGroupButtonProps = Omit<ButtonProps, "size"> &
  VariantProps<typeof inputGroupButtonVariants>;

/**
 * Button of the group. It keeps every `Button` variant (`variant="ghost"` by
 * default) and narrows the size to the four addon sizes: `xs`, `sm`,
 * `icon-xs` and `icon-sm`. It cancels its own focus ring so the wrapper stays
 * the only element painting one.
 */
export function InputGroupButton({
  className,
  variant = "ghost",
  size,
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      data-slot="input-group-button"
      data-size={size ?? "xs"}
      variant={variant}
      className={inputGroupButtonVariants({ size, className })}
      {...props}
    />
  );
}

export type InputGroupInputProps = InputProps;

/**
 * Single-line control of the group. It wraps `Input` from M2 and only removes
 * the border and the ring the wrapper already paints; every native attribute
 * and `aria-invalid` keep working, and the invalid state travels up to the
 * wrapper.
 */
export function InputGroupInput({ className, ...props }: InputGroupInputProps) {
  useInputGroupInvalid(props["aria-invalid"]);

  return (
    <Input
      data-slot="input-group-input"
      className={
        className ? `${INPUT_GROUP_CONTROL_CLASSES} ${className}` : INPUT_GROUP_CONTROL_CLASSES
      }
      {...props}
    />
  );
}

export type InputGroupTextareaProps = TextareaProps;

/**
 * Multi-line control of the group. It wraps `Textarea` from M2 under the same
 * rule as `InputGroupInput`: the border and the ring stay on the wrapper and
 * the group grows with the textarea because there is no fixed height.
 */
export function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  useInputGroupInvalid(props["aria-invalid"]);

  return (
    <Textarea
      data-slot="input-group-textarea"
      className={
        className ? `${INPUT_GROUP_CONTROL_CLASSES} ${className}` : INPUT_GROUP_CONTROL_CLASSES
      }
      {...props}
    />
  );
}

const INPUT_GROUP_TEXT_CLASSES =
  "flex shrink-0 items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

export type InputGroupTextProps = ComponentProps<"span">;

/**
 * Non-interactive text of an addon, such as a prefix or a unit. It reads
 * `--muted-foreground` so it stays readable without competing with the value.
 */
export function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      data-slot="input-group-text"
      className={className ? `${INPUT_GROUP_TEXT_CLASSES} ${className}` : INPUT_GROUP_TEXT_CLASSES}
      {...props}
    />
  );
}
