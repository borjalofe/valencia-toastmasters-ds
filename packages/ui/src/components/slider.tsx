"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";
import type { ComponentProps } from "react";
import { createContext, useContext, useEffect, useState } from "react";

/**
 * The root leaves a 44 px touch lane around the 4 px track so the target never
 * depends on the drawn thickness. `touch-none` keeps the browser from scrolling
 * while a drag moves the thumb.
 */
const ROOT_CLASSES = [
  "group/slider relative flex touch-none select-none items-center",
  "data-[orientation=horizontal]:h-11 data-[orientation=horizontal]:w-full",
  "data-[orientation=vertical]:h-44 data-[orientation=vertical]:w-11 data-[orientation=vertical]:flex-col",
  "data-[disabled]:cursor-not-allowed",
].join(" ");

/**
 * The track is `relative` (the thumb is absolutely positioned inside it) and
 * never `overflow-hidden`: clipping would cut the 44 px touch lane down to the
 * 4 px track. The flex lane centers the thumb's static position on the axis
 * the thumb does not travel. It reads `--muted` for the fill.
 */
const TRACK_CLASSES = [
  "relative flex grow items-center rounded-full bg-muted",
  "data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full",
  "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1 data-[orientation=vertical]:flex-col",
].join(" ");

/**
 * The filled part reads `--primary` and turns to `--muted-foreground` with the
 * rest of the control when the root is disabled.
 */
const RANGE_CLASSES = [
  "absolute rounded-full bg-primary",
  "group-data-[disabled]/slider:bg-muted-foreground",
  "data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
].join(" ");

/**
 * The thumb is the 44 px touch target (`size-11`) that holds focus and the
 * roving tabindex; the 20 px circle inside paints every state. Radix positions
 * the thumb with `position: absolute` and the transform variable it writes on
 * the root, so the thumb must not carry a transform of its own.
 */
const THUMB_CLASSES = "group/thumb flex size-11 shrink-0 items-center justify-center rounded-full";

const INDICATOR_CLASSES = [
  "pointer-events-none flex size-5 items-center justify-center rounded-full border-2 border-primary bg-background transition-colors",
  "group-focus-visible/thumb:ring-[3px] group-focus-visible/thumb:ring-ring/50",
  "group-focus-visible/thumb:ring-offset-2 group-focus-visible/thumb:ring-offset-background",
  "group-data-[disabled]/thumb:border-muted-foreground group-data-[disabled]/thumb:bg-muted",
].join(" ");

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

type FormatValue = (value: number) => string;

type SliderContextValue = {
  formatValue?: FormatValue;
  values: number[];
};

const SliderContext = createContext<SliderContextValue>({ values: [] });

type SliderPrimitiveProps = ComponentProps<typeof SliderPrimitive.Root>;

export type SliderProps = SliderPrimitiveProps & {
  /**
   * Turns the numeric value into the text a screen reader announces through
   * `aria-valuetext`, for example `(value) => \`${value} %\``. Use it when the
   * unit or the scale is not obvious from a bare number.
   */
  formatValue?: FormatValue;
};

/**
 * Brand slider built on `@radix-ui/react-slider`. Radix writes
 * `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-orientation` on
 * each thumb and owns the arrow, `Home`, `End` and page keys; the component
 * does not duplicate them and only adds `aria-valuetext` when `formatValue` is
 * given.
 */
export function Slider({
  className,
  formatValue,
  value,
  defaultValue,
  onValueChange,
  ...props
}: SliderProps) {
  const [values, setValues] = useState<number[]>(() => value ?? defaultValue ?? [props.min ?? 0]);

  useEffect(() => {
    if (value) {
      setValues(value);
    }
  }, [value]);

  return (
    <SliderContext.Provider value={{ formatValue, values }}>
      <SliderPrimitive.Root
        data-slot="slider"
        className={cx(ROOT_CLASSES, className)}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => {
          setValues(next);
          onValueChange?.(next);
        }}
        {...props}
      />
    </SliderContext.Provider>
  );
}

export function SliderTrack({ className, ...props }: ComponentProps<typeof SliderPrimitive.Track>) {
  return (
    <SliderPrimitive.Track
      data-slot="slider-track"
      className={cx(TRACK_CLASSES, className)}
      {...props}
    />
  );
}

export function SliderRange({ className, ...props }: ComponentProps<typeof SliderPrimitive.Range>) {
  return (
    <SliderPrimitive.Range
      data-slot="slider-range"
      className={cx(RANGE_CLASSES, className)}
      {...props}
    />
  );
}

type SliderThumbNameProps =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-label"?: string; "aria-labelledby": string };

/**
 * A thumb without an accessible name leaves a `role="slider"` unnamed, so the
 * type requires `aria-label` or `aria-labelledby` at compile time.
 */
export type SliderThumbProps = Omit<
  ComponentProps<typeof SliderPrimitive.Thumb>,
  "aria-label" | "aria-labelledby"
> &
  SliderThumbNameProps;

export function SliderThumb({ className, ...props }: SliderThumbProps) {
  const { formatValue, values } = useContext(SliderContext);
  const [thumb, setThumb] = useState<HTMLSpanElement | null>(null);

  /**
   * Radix writes `aria-valuenow` on the thumb and reveals no value prop, so
   * each thumb formats the number it already announced. Radix resolves the
   * thumb index one render after mount, so the effect waits for the node and
   * reruns on every value change, the same commit that refreshes
   * `aria-valuenow`.
   */
  useEffect(() => {
    if (!thumb) {
      return;
    }
    if (!formatValue) {
      thumb.removeAttribute("aria-valuetext");
      return;
    }
    const announced = thumb.getAttribute("aria-valuenow");
    thumb.setAttribute("aria-valuetext", formatValue(Number(announced ?? values[0] ?? 0)));
  }, [formatValue, values, thumb]);

  return (
    <SliderPrimitive.Thumb
      data-slot="slider-thumb"
      className={cx(THUMB_CLASSES, className)}
      {...props}
      ref={setThumb}
    >
      <span data-slot="slider-thumb-indicator" className={INDICATOR_CLASSES} />
    </SliderPrimitive.Thumb>
  );
}
