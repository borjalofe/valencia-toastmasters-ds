import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Checkbox } from "./checkbox";
import { Label } from "./label";

function glyphPaths(container: HTMLElement): string[] {
  return Array.from(container.querySelectorAll("svg path")).map(
    (path) => path.getAttribute("d") ?? "",
  );
}

describe("Checkbox", () => {
  it("renders an unchecked box with aria-checked false, data-slot and no axe violations", async () => {
    const { container } = render(<Checkbox aria-label="Acepto" />);

    const checkbox = screen.getByRole("checkbox", { name: "Acepto" });
    expect(checkbox).toHaveAttribute("data-slot", "checkbox");
    expect(checkbox).toHaveAttribute("aria-checked", "false");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("publishes aria-checked mixed for the indeterminate state and shows the dash glyph", () => {
    const { container } = render(<Checkbox aria-label="Acepto" checked="indeterminate" />);

    const checkbox = screen.getByRole("checkbox", { name: "Acepto" });
    expect(checkbox).toHaveAttribute("aria-checked", "mixed");
    expect(checkbox).toHaveAttribute("data-state", "indeterminate");

    const icons = Array.from(container.querySelectorAll("svg")).map(
      (icon) => icon.getAttribute("class") ?? "",
    );
    expect(icons).toHaveLength(2);
    expect(icons[0]).not.toContain("group-data-[state=indeterminate]:block");
    expect(icons[1]).toContain("group-data-[state=indeterminate]:block");
    expect(glyphPaths(container)[0]).not.toBe(glyphPaths(container)[1]);
  });

  it("draws the check glyph when marked and keeps the dash hidden", () => {
    const { container } = render(<Checkbox aria-label="Acepto" defaultChecked />);

    const checkbox = screen.getByRole("checkbox", { name: "Acepto" });
    expect(checkbox).toHaveAttribute("aria-checked", "true");

    const icons = Array.from(container.querySelectorAll("svg")).map(
      (icon) => icon.getAttribute("class") ?? "",
    );
    expect(icons).toHaveLength(2);
    expect(icons[0]).toContain("group-data-[state=indeterminate]:hidden");
    expect(icons[1]).toContain("hidden");
    expect(glyphPaths(container)[0]).not.toBe(glyphPaths(container)[1]);
  });

  it("sizes the root at size-11 with an 18 px box and toggles with Space", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Acepto" />);

    const checkbox = screen.getByRole("checkbox", { name: "Acepto" });
    expect(checkbox.className).toContain("size-11");

    const box = checkbox.querySelector("[data-slot='checkbox-box']");
    expect(box?.className).toContain("size-[18px]");
    expect(box?.className).toContain("border-input");
    expect(box?.className).toContain("group-data-[state=checked]:bg-primary");
    expect(box?.className).toContain("group-focus-visible:ring-ring/50");
    expect(box?.className).toContain("group-data-[disabled]:bg-muted");
    expect(box?.className).toContain("group-data-[disabled]:text-muted-foreground");
    expect(box?.className).not.toContain("opacity-");

    await user.tab();
    expect(checkbox).toHaveFocus();
    await user.keyboard(" ");
    expect(checkbox).toHaveAttribute("aria-checked", "true");
  });

  it("takes its accessible name from Label htmlFor and id inside a gap-2 composition", async () => {
    const { container } = render(
      <div className="flex items-center gap-2">
        <Checkbox id="acepto" />
        <Label htmlFor="acepto">Acepto los términos</Label>
      </div>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Acepto los términos" });
    expect(checkbox).toHaveAttribute("id", "acepto");
    expect(container.firstElementChild?.className).toContain("gap-2");
    expect(await axe(container)).toHaveNoViolations();
  });
});
