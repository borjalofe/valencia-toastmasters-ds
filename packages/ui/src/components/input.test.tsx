import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Input } from "./input";

/** Every class in the list that sets a height, so the suite can prove `min-h-11` is the only one. */
function heightClasses(className: string): string[] {
  return className
    .split(/\s+/)
    .filter((token) => /(^|:)-?h-/.test(token) && !token.includes("min-h-"));
}

describe("Input", () => {
  it("renders an input resolved by its label, with data-slot and no axe violations", async () => {
    const { container } = render(
      <>
        <label htmlFor="email">Email</label>
        <Input id="email" />
      </>,
    );

    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("data-slot", "input");
    expect(input).toHaveAttribute("type", "text");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("links --input and --background, skips --border and keeps min-h-11 as the only height", () => {
    render(<Input aria-label="Email" className="reviewer-class" />);

    const input = screen.getByLabelText("Email");
    expect(input.className).toContain("border-input");
    expect(input.className).toContain("bg-background");
    expect(input.className).toContain("min-h-11");
    expect(input.className).not.toContain("border-border");
    expect(input.className).toContain("reviewer-class");
    expect(heightClasses(input.className)).toEqual([]);
  });

  it("applies --muted when disabled", async () => {
    const { container } = render(<Input aria-label="Email" disabled />);

    const input = screen.getByLabelText("Email");
    expect(input).toBeDisabled();
    expect(input.className).toContain("disabled:bg-muted");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("applies --destructive on aria-invalid and keeps the --ring focus ring", async () => {
    const { container } = render(<Input aria-label="Email" aria-invalid="true" />);

    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.className).toContain("aria-invalid:border-destructive");
    expect(input.className).toContain("focus-visible:ring-ring/50");
    expect(input.className).not.toMatch(/aria-invalid:ring-/);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("accepts typed text", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Email" />);

    const input = screen.getByLabelText("Email");
    await user.click(input);
    await user.keyboard("hola@valenciatoastmasters.es");

    expect(input).toHaveValue("hola@valenciatoastmasters.es");
  });
});
