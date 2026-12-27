"use client";

import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import type { VariantProps } from "class-variance-authority";
import { type CSSProperties, createContext, type ReactNode, useContext, useState } from "react";

import { toggleVariants } from "./toggle";

type ToggleVariant = NonNullable<VariantProps<typeof toggleVariants>["variant"]>;
type ToggleSize = NonNullable<VariantProps<typeof toggleVariants>["size"]>;

type ToggleGroupContextValue =
  | {
      type: "single";
      value: string;
      variant: ToggleVariant;
      size: ToggleSize;
      spacing: number;
    }
  | {
      type: "multiple";
      value: string[];
      variant: ToggleVariant;
      size: ToggleSize;
      spacing: number;
    };

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

function useToggleGroupContext(): ToggleGroupContextValue {
  const context = useContext(ToggleGroupContext);
  if (!context) {
    throw new Error("ToggleGroupItem debe usarse dentro de ToggleGroup");
  }
  return context;
}

/**
 * The root is a horizontal flex row; `spacing` becomes its gap.
 */
const ROOT_CLASSES = "flex w-fit items-center";

/**
 * Joined items keep the outer `--radius-md` corners only: the first item keeps
 * the leading pair and the last item the trailing pair. The base
 * `toggleVariants` already carries `rounded-md`, so the joined overrides use
 * the important modifier and cannot lose to utility source order. The default
 * variant draws the seam with `--border`; the outline variant already owns its
 * `--input` border, so only the leading border of the first item stays.
 */
const JOINED_ROUNDING_CLASSES = "rounded-none! first:rounded-l-md! last:rounded-r-md!";
const JOINED_DEFAULT_ITEM_CLASSES = `${JOINED_ROUNDING_CLASSES} border-l border-border first:border-l-0`;
const JOINED_OUTLINE_ITEM_CLASSES = `${JOINED_ROUNDING_CLASSES} border-l-0! first:border-l!`;

function cx(...classes: (string | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

type ToggleGroupBaseProps = VariantProps<typeof toggleVariants> & {
  spacing?: number;
  "aria-label": string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export type ToggleGroupSingleProps = Omit<
  ToggleGroupPrimitive.ToggleGroupSingleProps,
  "aria-label" | "role"
> &
  ToggleGroupBaseProps;

export type ToggleGroupMultipleProps = Omit<
  ToggleGroupPrimitive.ToggleGroupMultipleProps,
  "aria-label" | "role"
> &
  ToggleGroupBaseProps;

export type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

function ToggleGroupSingle({
  variant: variantProp = "default",
  size: sizeProp = "default",
  spacing = 0,
  className,
  style,
  children,
  value,
  defaultValue,
  onValueChange,
  ...rootProps
}: ToggleGroupSingleProps) {
  const variant = variantProp ?? "default";
  const size = sizeProp ?? "default";
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const currentValue = value !== undefined ? value : internalValue;

  const handleValueChange = (next: string) => {
    if (value === undefined) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  return (
    <ToggleGroupPrimitive.Root
      {...rootProps}
      type="single"
      role="group"
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      className={cx(ROOT_CLASSES, className)}
      style={{ ...style, gap: spacing }}
      value={currentValue}
      onValueChange={handleValueChange}
    >
      <ToggleGroupContext.Provider
        value={{ type: "single", value: currentValue, variant, size, spacing }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

function ToggleGroupMultiple({
  variant: variantProp = "default",
  size: sizeProp = "default",
  spacing = 0,
  className,
  style,
  children,
  value,
  defaultValue,
  onValueChange,
  ...rootProps
}: ToggleGroupMultipleProps) {
  const variant = variantProp ?? "default";
  const size = sizeProp ?? "default";
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue ?? []);
  const currentValue = value !== undefined ? value : internalValue;

  const handleValueChange = (next: string[]) => {
    if (value === undefined) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  return (
    <ToggleGroupPrimitive.Root
      {...rootProps}
      type="multiple"
      role="group"
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      className={cx(ROOT_CLASSES, className)}
      style={{ ...style, gap: spacing }}
      value={currentValue}
      onValueChange={handleValueChange}
    >
      <ToggleGroupContext.Provider
        value={{ type: "multiple", value: currentValue, variant, size, spacing }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

/**
 * Group of toggle buttons built on `@radix-ui/react-toggle-group`. Radix owns
 * the roving tabindex and the arrow key navigation, so the group is one Tab
 * stop and the component adds no `onKeyDown`. The root always exposes
 * `role="group"` and the type requires an accessible `aria-label`.
 */
export function ToggleGroup(props: ToggleGroupProps) {
  if (props.type === "single") {
    return <ToggleGroupSingle {...props} />;
  }
  return <ToggleGroupMultiple {...props} />;
}

export type ToggleGroupItemProps = ToggleGroupPrimitive.ToggleGroupItemProps &
  VariantProps<typeof toggleVariants>;

/**
 * A single toggle inside a ToggleGroup. Radix writes `data-state` and
 * `data-disabled`; the component restates `aria-pressed` and `role="button"`
 * so the single group keeps the pressed-button contract instead of Radix's
 * internal radio role, which would be invalid inside `role="group"`.
 */
export function ToggleGroupItem({
  variant,
  size,
  className,
  value,
  ...itemProps
}: ToggleGroupItemProps) {
  const context = useToggleGroupContext();
  const resolvedVariant = variant ?? context.variant;
  const resolvedSize = size ?? context.size;
  const pressed =
    context.type === "single" ? context.value === value : context.value.includes(value);
  const joined = context.spacing === 0;
  const joinedClasses = joined
    ? resolvedVariant === "outline"
      ? JOINED_OUTLINE_ITEM_CLASSES
      : JOINED_DEFAULT_ITEM_CLASSES
    : undefined;
  // Radix writes aria-checked on single items; the group uses role="group"
  // with pressed buttons, so the item restates the button contract and clears
  // the radio attribute through a spread so it never reaches the DOM.
  const buttonAriaProps = {
    role: "button",
    "aria-pressed": pressed,
    "aria-checked": undefined,
  };

  return (
    <ToggleGroupPrimitive.Item
      {...itemProps}
      {...buttonAriaProps}
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      value={value}
      className={cx(
        toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
        joinedClasses,
        className,
      )}
    />
  );
}
