import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Label } from "./label";

describe("Label", () => {
  it("requires htmlFor at the type level", () => {
    // @ts-expect-error htmlFor is required by LabelProps
    const element = <Label>Email</Label>;

    expect(element.type).toBe(Label);
  });

  it("associates the label with its control through htmlFor and id, with data-slot and no axe violations", async () => {
    const { container } = render(
      <>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>,
    );

    const label = screen.getByText("Email");
    expect(label).toHaveAttribute("data-slot", "label");
    expect(label).toHaveAttribute("for", "email");
    expect(label.className).toContain("text-foreground");
    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "email");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("paints the required marker in --destructive, hides it from assistive tech and announces (obligatorio)", async () => {
    const { container } = render(
      <>
        <Label htmlFor="email" required>
          Email
        </Label>
        <input id="email" />
      </>,
    );

    const mark = container.querySelector('[data-slot="label"] [aria-hidden="true"]');
    expect(mark).toHaveTextContent("*");
    expect(mark?.className).toContain("text-destructive");

    const onlyForScreenReaders = screen.getByText("(obligatorio)");
    expect(onlyForScreenReaders.className).toContain("sr-only");

    const input = screen.getByRole("textbox", { name: /Email\s*\(obligatorio\)/ });
    expect(input).toHaveAccessibleName("Email (obligatorio)");
    expect(input).not.toHaveAccessibleName(/\*/);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("keeps the htmlFor/id association and 8 px separation in the row variant", async () => {
    const { container } = render(
      <Label htmlFor="email" variant="row">
        <span>Email</span>
        <input id="email" />
      </Label>,
    );

    const label = container.querySelector('[data-slot="label"]');
    expect(label).toHaveAttribute("for", "email");
    expect(label?.className).toContain("gap-2");
    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "email");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("merges className with the variant classes", () => {
    render(
      <Label htmlFor="email" className="reviewer-class">
        Email
      </Label>,
    );

    expect(screen.getByText("Email").className).toContain("reviewer-class");
  });
});
