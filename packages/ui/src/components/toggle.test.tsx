import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Bold } from "lucide-react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Toggle } from "./toggle";

describe("Toggle", () => {
  it("renders data-slot and the Radix data-state", () => {
    render(<Toggle>Destacar</Toggle>);

    const toggle = screen.getByRole("button", { name: "Destacar" });
    expect(toggle).toHaveAttribute("data-slot", "toggle");
    expect(toggle).toHaveAttribute("data-state", "off");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("toggles aria-pressed, data-state and onPressedChange on click", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<Toggle onPressedChange={onPressedChange}>Destacar</Toggle>);

    const toggle = screen.getByRole("button", { name: "Destacar" });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveAttribute("data-state", "on");
    expect(onPressedChange).toHaveBeenLastCalledWith(true);

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(toggle).toHaveAttribute("data-state", "off");
    expect(onPressedChange).toHaveBeenLastCalledWith(false);
    expect(onPressedChange).toHaveBeenCalledTimes(2);
  });

  it("starts pressed with defaultPressed", () => {
    render(<Toggle defaultPressed>Destacar</Toggle>);

    const toggle = screen.getByRole("button", { name: "Destacar" });
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(toggle).toHaveAttribute("data-state", "on");
  });

  it("ignores click, Enter and Space when disabled", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(
      <Toggle disabled onPressedChange={onPressedChange}>
        Destacar
      </Toggle>,
    );

    const toggle = screen.getByRole("button", { name: "Destacar" });
    await user.click(toggle);
    toggle.focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");

    expect(toggle).toHaveAttribute("aria-pressed", "false");
    expect(toggle).toHaveAttribute("data-state", "off");
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it("renders both variants and the three sizes", () => {
    const variants = ["default", "outline"] as const;
    const sizes = ["sm", "default", "lg"] as const;

    for (const variant of variants) {
      for (const size of sizes) {
        const { unmount } = render(
          <Toggle variant={variant} size={size}>
            {`${variant} ${size}`}
          </Toggle>,
        );
        const toggle = screen.getByRole("button", { name: `${variant} ${size}` });
        expect(toggle).toHaveAttribute("data-slot", "toggle");
        expect(toggle.className).toContain("min-h-11");
        unmount();
      }
    }
  });

  it("names an icon-only toggle through aria-label", () => {
    render(
      <Toggle aria-label="Negrita">
        <Bold aria-hidden="true" />
      </Toggle>,
    );

    const toggle = screen.getByRole("button", { name: "Negrita" });
    expect(toggle.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("rejects a toggle without children and without aria-label at the type level", () => {
    const nameless = (
      // @ts-expect-error: a Toggle without children requires aria-label.
      <Toggle />
    );

    expect(nameless).toBeDefined();
  });

  it("has no accessible violations", async () => {
    const { container } = render(
      <div>
        <Toggle>Destacar</Toggle>
        <Toggle variant="outline" size="lg" defaultPressed>
          Destacar
        </Toggle>
        <Toggle aria-label="Negrita">
          <Bold aria-hidden="true" />
        </Toggle>
      </div>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
