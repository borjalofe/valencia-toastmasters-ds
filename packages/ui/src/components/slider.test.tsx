import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Slider, SliderRange, SliderThumb, SliderTrack } from "./slider";

/** jsdom has no ResizeObserver and Radix measures the thumb with one. */
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;
});

function SingleSlider(props: {
  defaultValue?: number[];
  disabled?: boolean;
  formatValue?: (value: number) => string;
  onValueChange?: (value: number[]) => void;
  step?: number;
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <Slider
      defaultValue={props.defaultValue}
      disabled={props.disabled}
      formatValue={props.formatValue}
      onValueChange={props.onValueChange}
      step={props.step}
      orientation={props.orientation}
    >
      <SliderTrack>
        <SliderRange />
      </SliderTrack>
      <SliderThumb aria-label="Volumen" />
    </Slider>
  );
}

function RangeSlider(props: {
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
}) {
  return (
    <Slider defaultValue={props.defaultValue} onValueChange={props.onValueChange}>
      <SliderTrack>
        <SliderRange />
      </SliderTrack>
      <SliderThumb aria-label="Volumen mínimo" />
      <SliderThumb aria-label="Volumen máximo" />
    </Slider>
  );
}

describe("Slider", () => {
  it("exports the four parts with their data-slot", () => {
    const { container } = render(<SingleSlider defaultValue={[40]} />);

    expect(container.querySelector("[data-slot='slider']")).not.toBeNull();
    expect(container.querySelector("[data-slot='slider-track']")).not.toBeNull();
    expect(container.querySelector("[data-slot='slider-range']")).not.toBeNull();
    expect(container.querySelector("[data-slot='slider-thumb']")).not.toBeNull();
  });

  it("walks one thumb with the arrow, Home, End and page keys", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SingleSlider defaultValue={[20]} onValueChange={onValueChange} />);

    const thumb = screen.getByRole("slider", { name: "Volumen" });
    expect(thumb).toHaveAttribute("aria-valuemin", "0");
    expect(thumb).toHaveAttribute("aria-valuemax", "100");
    expect(thumb).toHaveAttribute("aria-valuenow", "20");

    thumb.focus();
    await user.keyboard("{ArrowRight}");
    expect(thumb).toHaveAttribute("aria-valuenow", "21");
    await user.keyboard("{ArrowLeft}");
    expect(thumb).toHaveAttribute("aria-valuenow", "20");
    await user.keyboard("{PageUp}");
    expect(thumb).toHaveAttribute("aria-valuenow", "30");
    await user.keyboard("{PageDown}");
    expect(thumb).toHaveAttribute("aria-valuenow", "20");
    await user.keyboard("{Home}");
    expect(thumb).toHaveAttribute("aria-valuenow", "0");
    await user.keyboard("{End}");
    expect(thumb).toHaveAttribute("aria-valuenow", "100");

    expect(onValueChange).toHaveBeenCalledTimes(6);
  });

  it("moves between two thumbs with Tab and keeps the first under the second", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RangeSlider defaultValue={[50, 50]} onValueChange={onValueChange} />);

    const low = screen.getByRole("slider", { name: "Volumen mínimo" });
    const high = screen.getByRole("slider", { name: "Volumen máximo" });

    await user.tab();
    expect(low).toHaveFocus();
    await user.tab();
    expect(high).toHaveFocus();

    low.focus();
    fireEvent.keyDown(low, { key: "ArrowRight" });

    expect(low).toHaveAttribute("aria-valuenow", "50");
    expect(high).toHaveAttribute("aria-valuenow", "51");
    expect(Number(low.getAttribute("aria-valuenow"))).toBeLessThanOrEqual(
      Number(high.getAttribute("aria-valuenow")),
    );
    expect(onValueChange).toHaveBeenCalledWith([50, 51]);
  });

  it("announces the formatted value through aria-valuetext", async () => {
    const user = userEvent.setup();
    render(<SingleSlider defaultValue={[50]} formatValue={(value) => `${value} %`} />);

    const thumb = screen.getByRole("slider", { name: "Volumen" });
    expect(thumb).toHaveAttribute("aria-valuetext", "50 %");

    thumb.focus();
    await user.keyboard("{ArrowRight}");
    expect(thumb).toHaveAttribute("aria-valuetext", "51 %");
  });

  it("leaves aria-valuetext out when formatValue is absent", () => {
    render(<SingleSlider defaultValue={[50]} />);

    expect(screen.getByRole("slider", { name: "Volumen" })).not.toHaveAttribute("aria-valuetext");
  });

  it("marks a disabled thumb and ignores the arrows", () => {
    const onValueChange = vi.fn();
    render(<SingleSlider defaultValue={[20]} disabled onValueChange={onValueChange} />);

    const thumb = screen.getByRole("slider", { name: "Volumen" });
    expect(thumb).toHaveAttribute("data-disabled", "");

    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    fireEvent.keyDown(thumb, { key: "End" });

    expect(thumb).toHaveAttribute("aria-valuenow", "20");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("turns the thumb vertical and raises the value with ArrowUp", async () => {
    const user = userEvent.setup();
    render(<SingleSlider defaultValue={[20]} orientation="vertical" />);

    const thumb = screen.getByRole("slider", { name: "Volumen" });
    expect(thumb).toHaveAttribute("aria-orientation", "vertical");

    thumb.focus();
    await user.keyboard("{ArrowUp}");
    expect(thumb).toHaveAttribute("aria-valuenow", "21");
  });

  it("has no axe violations", async () => {
    const { container } = render(<RangeSlider defaultValue={[25, 75]} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
