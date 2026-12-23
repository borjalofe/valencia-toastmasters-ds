import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Separator } from "./separator";

describe("Separator", () => {
  it("renders the primitive root with its data-slot and no role by default", () => {
    render(<Separator data-testid="rule" />);

    const rule = screen.getByTestId("rule");
    expect(rule).toHaveAttribute("data-slot", "separator");
    expect(rule).toHaveAttribute("role", "none");
    expect(rule).not.toHaveAttribute("aria-orientation");
  });

  it("exposes role and orientation when decorative is false", () => {
    render(<Separator data-testid="rule" decorative={false} orientation="vertical" />);

    const rule = screen.getByTestId("rule");
    expect(rule).toHaveAttribute("role", "separator");
    expect(rule).toHaveAttribute("aria-orientation", "vertical");
  });

  it("omits aria-orientation on the horizontal semantic rule because horizontal is implicit", () => {
    render(<Separator data-testid="rule" decorative={false} />);

    const rule = screen.getByTestId("rule");
    expect(rule).toHaveAttribute("role", "separator");
    expect(rule).not.toHaveAttribute("aria-orientation");
  });

  it("draws a 1 px hairline in --border and never uses --input", () => {
    render(<Separator data-testid="rule" />);

    const className = screen.getByTestId("rule").className;
    expect(className).toContain("bg-border");
    expect(className).toContain("data-[orientation=horizontal]:h-px");
    expect(className).toContain("data-[orientation=vertical]:w-px");
    expect(className).not.toContain("--input");
    expect(className).not.toContain("border-input");
  });

  it("stays axe clean in both orientations and both semantics", async () => {
    const { container } = render(
      <>
        <Separator />
        <Separator decorative={false} />
        <Separator orientation="vertical" />
        <Separator decorative={false} orientation="vertical" />
      </>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
