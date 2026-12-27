"use client";

import * as React from "react";
import {
  type ClassNames,
  type CustomComponents,
  DateLib,
  type DayButtonProps,
  DayPicker,
  Day as DayPickerDay,
  Month as DayPickerMonth,
  MonthCaption as DayPickerMonthCaption,
  Months as DayPickerMonths,
  type DayPickerProps,
  Root as DayPickerRoot,
  Weekday as DayPickerWeekday,
  type DayProps,
  type Formatters,
  type MonthCaptionProps,
  type MonthProps,
  type MonthsProps,
  type RootProps,
  UI,
  type WeekdayProps,
} from "react-day-picker";
import { es } from "react-day-picker/locale";

function cx(...parts: Array<string | undefined | false>): string {
  return parts.filter(Boolean).join(" ");
}

const ROOT_CLASSES = "w-fit select-none";
const MONTHS_CLASSES = "relative flex flex-col gap-4 sm:flex-row";
const MONTH_CLASSES = "flex flex-col gap-3";
const CAPTION_CLASSES = "flex h-9 items-center justify-center px-9";
const CAPTION_LABEL_CLASSES = "text-foreground text-sm font-medium";
const NAV_CLASSES = "absolute inset-x-0 top-0 flex h-9 items-center justify-between";
const NAV_BUTTON_CLASSES =
  "inline-flex size-9 items-center justify-center rounded-md border-0 bg-transparent p-0 text-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-disabled:pointer-events-none aria-disabled:opacity-50";
const CHEVRON_CLASSES = "size-4";
const GRID_CLASSES = "w-full border-collapse";
const WEEKDAYS_CLASSES = "flex";
const WEEKDAY_CLASSES =
  "flex size-9 items-center justify-center text-muted-foreground text-[0.8rem] font-normal";
const WEEK_CLASSES = "flex w-full";
const DAY_CLASSES = "relative size-9 p-0 text-center align-middle";
const DROPDOWN_NAV_CLASSES = "flex items-center gap-1";
const DROPDOWN_ROOT_CLASSES = "relative inline-flex items-center";
const DROPDOWN_CLASSES =
  "h-8 rounded-md border border-input bg-background pr-6 pl-2 text-sm text-foreground outline-none transition-[color,box-shadow] appearance-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const CALENDAR_FORMATTERS: Partial<Formatters> = {
  formatCaption: (month, options, dateLib) =>
    (dateLib ?? new DateLib(options)).format(month, "LLLL 'de' y"),
};

const CALENDAR_CLASS_NAMES: Partial<ClassNames> = {
  [UI.Months]: MONTHS_CLASSES,
  [UI.Month]: MONTH_CLASSES,
  [UI.MonthCaption]: CAPTION_CLASSES,
  [UI.CaptionLabel]: CAPTION_LABEL_CLASSES,
  [UI.Nav]: NAV_CLASSES,
  [UI.PreviousMonthButton]: NAV_BUTTON_CLASSES,
  [UI.NextMonthButton]: NAV_BUTTON_CLASSES,
  [UI.Chevron]: CHEVRON_CLASSES,
  [UI.MonthGrid]: GRID_CLASSES,
  [UI.Weekdays]: WEEKDAYS_CLASSES,
  [UI.Weekday]: WEEKDAY_CLASSES,
  [UI.Week]: WEEK_CLASSES,
  [UI.Day]: DAY_CLASSES,
  [UI.Dropdowns]: DROPDOWN_NAV_CLASSES,
  [UI.Dropdown]: DROPDOWN_CLASSES,
  [UI.DropdownRoot]: DROPDOWN_ROOT_CLASSES,
};

const DAY_BUTTON_CLASSES =
  "inline-flex size-9 items-center justify-center rounded-md border-0 p-0 text-sm font-normal text-foreground transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const DAY_OUTSIDE_CLASSES = "text-muted-foreground";
const DAY_TODAY_CLASSES = "bg-accent text-accent-foreground";
const DAY_SELECTED_CLASSES = "bg-primary text-primary-foreground";
const DAY_RANGE_MIDDLE_CLASSES = "bg-accent text-accent-foreground";
const DAY_DISABLED_CLASSES = "cursor-not-allowed bg-muted text-muted-foreground";

/** Props accepted by the calendar day button. */
export type CalendarDayButtonProps = DayButtonProps;

/**
 * Renders one day of the grid. The day of today gets `aria-current="date"`;
 * range days expose `data-range-start`, `data-range-end` and
 * `data-range-middle` so the tokens of each state stay in the stylesheet.
 */
export function CalendarDayButton({ day, modifiers, className, ...props }: CalendarDayButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus();
    }
  }, [modifiers.focused]);

  const rangeStart = Boolean(modifiers.range_start);
  const rangeEnd = Boolean(modifiers.range_end);
  const rangeMiddle = Boolean(modifiers.range_middle);
  const selected = Boolean(modifiers.selected);

  const stateClasses = cx(
    modifiers.outside && DAY_OUTSIDE_CLASSES,
    modifiers.today && !selected && !rangeMiddle && DAY_TODAY_CLASSES,
    rangeMiddle && DAY_RANGE_MIDDLE_CLASSES,
    (rangeStart || rangeEnd) && DAY_SELECTED_CLASSES,
    selected && !rangeMiddle && DAY_SELECTED_CLASSES,
    modifiers.disabled && DAY_DISABLED_CLASSES,
  );

  return (
    <button
      {...props}
      ref={ref}
      type="button"
      data-slot="calendar-day-button"
      aria-current={modifiers.today ? "date" : undefined}
      aria-disabled={modifiers.disabled ? "true" : undefined}
      data-range-start={rangeStart ? "true" : undefined}
      data-range-end={rangeEnd ? "true" : undefined}
      data-range-middle={rangeMiddle ? "true" : undefined}
      className={cx(DAY_BUTTON_CLASSES, stateClasses, className)}
    />
  );
}

function CalendarRoot(props: RootProps) {
  return <DayPickerRoot {...props} data-slot="calendar" />;
}

function CalendarMonths(props: MonthsProps) {
  return <DayPickerMonths {...props} data-slot="calendar-months" />;
}

function CalendarMonth(props: MonthProps) {
  return <DayPickerMonth {...props} data-slot="calendar-month" />;
}

function CalendarMonthCaption(props: MonthCaptionProps) {
  return <DayPickerMonthCaption {...props} data-slot="calendar-caption" />;
}

function CalendarWeekday(props: WeekdayProps) {
  return <DayPickerWeekday {...props} data-slot="calendar-weekday" />;
}

function CalendarDay(props: DayProps) {
  return <DayPickerDay {...props} data-slot="calendar-day" />;
}

const CALENDAR_COMPONENTS: Partial<CustomComponents> = {
  Root: CalendarRoot,
  Months: CalendarMonths,
  Month: CalendarMonth,
  MonthCaption: CalendarMonthCaption,
  Weekday: CalendarWeekday,
  Day: CalendarDay,
  DayButton: CalendarDayButton,
};

/** Props accepted by the calendar. */
export type CalendarProps = DayPickerProps & {
  className?: string;
};

/**
 * Wraps `react-day-picker` with the Spanish locale, a Monday-first week and
 * the tokens of the design system. Keyboard navigation, selection and
 * focus management stay in the library.
 */
export function Calendar({
  className,
  classNames,
  components,
  formatters,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      locale={es}
      weekStartsOn={1}
      classNames={{ ...CALENDAR_CLASS_NAMES, ...classNames }}
      components={{ ...CALENDAR_COMPONENTS, ...components }}
      formatters={{ ...CALENDAR_FORMATTERS, ...formatters }}
      className={cx(ROOT_CLASSES, className)}
      {...props}
    />
  );
}
