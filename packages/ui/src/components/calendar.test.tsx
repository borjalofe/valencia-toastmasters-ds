import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import type { DateRange } from "react-day-picker";
import { describe, expect, test, vi } from "vitest";
import { axe } from "vitest-axe";
import { Calendar, CalendarDayButton } from "../index";

function dayButton(container: HTMLElement, iso: string): HTMLElement {
  const cell = container.querySelector<HTMLElement>(
    `[data-slot="calendar-day"][data-day="${iso}"]`,
  );
  const button = cell?.querySelector<HTMLElement>("[data-slot='calendar-day-button']");
  if (!button) {
    throw new Error(`No day button for ${iso}`);
  }
  return button;
}

function SingleDemo({ onSelect }: { onSelect?: (date: Date | undefined) => void }) {
  const [selected, setSelected] = React.useState<Date | undefined>(undefined);
  return (
    <Calendar
      mode="single"
      defaultMonth={new Date(2026, 0, 1)}
      selected={selected}
      onSelect={(date) => {
        setSelected(date);
        onSelect?.(date);
      }}
    />
  );
}

function RangeDemo() {
  const [range, setRange] = React.useState<DateRange | undefined>(undefined);
  return (
    <Calendar
      mode="range"
      defaultMonth={new Date(2026, 0, 1)}
      selected={range}
      onSelect={setRange}
    />
  );
}

describe("Calendar", () => {
  test("re-exports Calendar and CalendarDayButton with their data-slots", () => {
    const { container } = render(<Calendar mode="single" defaultMonth={new Date(2026, 0, 1)} />);

    expect(typeof Calendar).toBe("function");
    expect(typeof CalendarDayButton).toBe("function");
    for (const slot of [
      "calendar",
      "calendar-months",
      "calendar-month",
      "calendar-caption",
      "calendar-weekday",
      "calendar-day",
      "calendar-day-button",
    ]) {
      expect(container.querySelector(`[data-slot="${slot}"]`)).not.toBeNull();
    }
  });

  test("reads the caption and the weekday headers in Spanish with Monday first", () => {
    const { container } = render(<Calendar mode="single" defaultMonth={new Date(2026, 0, 1)} />);

    const caption = container.querySelector("[data-slot='calendar-caption']");
    expect(caption?.textContent).toContain("enero de 2026");

    const weekdays = Array.from(container.querySelectorAll("[data-slot='calendar-weekday']")).map(
      (node) => node.textContent,
    );
    expect(weekdays).toEqual(["lu", "ma", "mi", "ju", "vi", "sá", "do"]);
  });

  test("renders Spanish month and year selects with captionLayout dropdown", () => {
    render(<Calendar mode="single" defaultMonth={new Date(2026, 0, 1)} captionLayout="dropdown" />);

    const month = screen.getByRole("combobox", { name: "Elegir el mes" });
    const year = screen.getByRole("combobox", { name: "Elegir el año" });
    expect(screen.getAllByRole("combobox")).toHaveLength(2);
    expect(month).toHaveDisplayValue("enero");
    expect(year).toHaveDisplayValue("2026");
  });

  test("selects one day with a click and keeps a single selected day", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(<SingleDemo onSelect={onSelect} />);

    await user.click(dayButton(container, "2026-01-15"));

    const [date] = onSelect.mock.calls[0] as [Date];
    expect(date).toEqual(new Date(2026, 0, 15));
    const day15 = dayButton(container, "2026-01-15");
    const cell15 = day15.closest("[data-slot='calendar-day']");
    expect(cell15).toHaveAttribute("aria-selected", "true");
    expect(day15).toHaveAttribute("aria-label", expect.stringContaining("seleccionado"));
    expect(container.querySelectorAll("[aria-selected='true']")).toHaveLength(1);
  });

  test("marks the start, the end and the middle days of a range", async () => {
    const user = userEvent.setup();
    const { container } = render(<RangeDemo />);

    await user.click(dayButton(container, "2026-01-10"));
    await user.click(dayButton(container, "2026-01-14"));

    const start = dayButton(container, "2026-01-10");
    const end = dayButton(container, "2026-01-14");
    expect(start).toHaveAttribute("data-range-start", "true");
    expect(end).toHaveAttribute("data-range-end", "true");
    for (const day of ["2026-01-11", "2026-01-12", "2026-01-13"]) {
      expect(dayButton(container, day)).toHaveAttribute("data-range-middle", "true");
    }
    expect(dayButton(container, "2026-01-09")).not.toHaveAttribute("data-range-middle");
    expect(dayButton(container, "2026-01-15")).not.toHaveAttribute("data-range-middle");
  });

  test("writes aria-current on today, blocks disabled days and keeps the tab stop on one day", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(
      <Calendar
        mode="single"
        defaultMonth={new Date(2026, 0, 1)}
        today={new Date(2026, 0, 15)}
        disabled={new Date(2026, 0, 20)}
        onSelect={onSelect}
      />,
    );

    const today = dayButton(container, "2026-01-15");
    expect(today).toHaveAttribute("aria-current", "date");
    expect(today.className).toContain("bg-accent");
    expect(today.className).toContain("text-accent-foreground");

    const disabled = dayButton(container, "2026-01-20");
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    expect(disabled.className).toContain("bg-muted");
    expect(disabled.className).toContain("text-muted-foreground");
    expect(disabled.className).not.toContain("opacity");

    await user.click(disabled);
    expect(onSelect).not.toHaveBeenCalled();

    const tabStops = container.querySelectorAll("[data-slot='calendar-day-button'][tabindex='0']");
    expect(tabStops).toHaveLength(1);
  });

  test("has no axe violations", async () => {
    const { container } = render(<SingleDemo />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
