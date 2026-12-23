import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Input } from "./input";
import { Textarea } from "./textarea";

/** Every class in the list that sets a height, so the suite can prove `min-h-22` is the only one. */
function heightClasses(className: string): string[] {
  return className
    .split(/\s+/)
    .filter((token) => /(^|:)-?h-/.test(token) && !token.includes("min-h-"));
}

/**
 * Border-layer classes shared by the two field components, so the suite proves
 * the parity against the rendered input instead of a copied class list.
 */
const SHARED_FIELD_CLASSES = [
  "border-input",
  "focus-visible:border-ring",
  "focus-visible:ring-ring/50",
  "aria-invalid:border-destructive",
  "disabled:bg-muted",
];

const LONG_VALUE = Array.from({ length: 30 }, (_, index) => `Línea ${index + 1}`).join("\n");

describe("Textarea", () => {
  it("renders a textarea resolved by its label, with data-slot and no axe violations", async () => {
    const { container } = render(
      <>
        <label htmlFor="message">Mensaje</label>
        <Textarea id="message" />
      </>,
    );

    const textarea = screen.getByLabelText("Mensaje");
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveAttribute("data-slot", "textarea");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("shares the border layer with input: --input, --ring, --destructive and --muted", () => {
    render(<Textarea aria-label="Mensaje" className="reviewer-class" />);

    const textarea = screen.getByLabelText("Mensaje");
    expect(textarea.className).toContain("border-input");
    expect(textarea.className).toContain("focus-visible:ring-ring/50");
    expect(textarea.className).toContain("aria-invalid:border-destructive");
    expect(textarea.className).toContain("disabled:bg-muted");
    expect(textarea.className).toContain("reviewer-class");

    // The parity is with the input component itself, not with a copy of its classes.
    render(<Input aria-label="Campo" />);
    const inputClasses = screen.getByLabelText("Campo").className;
    for (const token of SHARED_FIELD_CLASSES) {
      expect(inputClasses, `input lost ${token}`).toContain(token);
      expect(textarea.className, `textarea lost ${token}`).toContain(token);
    }
    expect(inputClasses).not.toContain("border-border");
    expect(textarea.className).not.toContain("border-border");
  });

  it("keeps min-h-22 and resize-y without horizontal resize, clipping or a fixed height", () => {
    render(<Textarea aria-label="Mensaje" />);

    const { className } = screen.getByLabelText("Mensaje");
    expect(className).toContain("min-h-22");
    expect(className).toContain("resize-y");
    expect(className).not.toMatch(/(^|\s)resize-x/);
    expect(className).not.toMatch(/(^|\s)resize(\s|$)/);
    expect(className).not.toContain("overflow-hidden");
    expect(heightClasses(className)).toEqual([]);
  });

  it("keeps a long value and passes axe", async () => {
    const { container } = render(
      <>
        <label htmlFor="message">Mensaje</label>
        <Textarea id="message" defaultValue={LONG_VALUE} />
      </>,
    );

    expect(screen.getByLabelText("Mensaje")).toHaveValue(LONG_VALUE);
    expect(await axe(container)).toHaveNoViolations();
  });
});
