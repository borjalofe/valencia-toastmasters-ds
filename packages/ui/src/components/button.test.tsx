import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { Button } from "./button";

const VARIANTS = [
  { variant: "default", expected: "bg-primary" },
  { variant: "destructive", expected: "bg-destructive" },
  { variant: "outline", expected: "border-border" },
  { variant: "secondary", expected: "bg-secondary" },
  { variant: "tertiary", expected: "bg-tertiary" },
  { variant: "ghost", expected: "hover:bg-accent" },
  { variant: "link", expected: "text-link" },
] as const;

const SIZES = [
  { size: "default", expected: "h-9" },
  { size: "sm", expected: "h-8" },
  { size: "lg", expected: "h-10" },
  { size: "icon", expected: "size-9" },
] as const;

describe("Button", () => {
  it("renders a button with its role, accessible name, data-slot and no axe violations", async () => {
    const { container } = render(<Button>Inscribirme</Button>);

    const button = screen.getByRole("button", { name: "Inscribirme" });
    expect(button).toHaveAttribute("data-slot", "button");
    expect(button).toHaveAttribute("type", "button");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders the seven variants and merges className with CVA", async () => {
    const { container } = render(
      VARIANTS.map(({ variant }) => (
        <Button key={variant} variant={variant} className="reviewer-class">
          {variant}
        </Button>
      )),
    );

    for (const { variant, expected } of VARIANTS) {
      const button = screen.getByRole("button", { name: variant });
      expect(button).toHaveAttribute("data-slot", "button");
      expect(button.className).toContain(expected);
      expect(button.className).toContain("reviewer-class");
    }

    expect(await axe(container)).toHaveNoViolations();
  });

  it("renders the four sizes", async () => {
    render(
      SIZES.map(({ size }) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      )),
    );

    for (const { size, expected } of SIZES) {
      expect(screen.getByRole("button", { name: size }).className).toContain(expected);
    }
  });

  it("hands data-slot to the child with asChild and nests no button", () => {
    const { container } = render(
      <Button asChild>
        <a href="#join">Inscribirme</a>
      </Button>,
    );

    const link = screen.getByRole("link", { name: "Inscribirme" });
    expect(link).toHaveAttribute("data-slot", "button");
    expect(container.querySelector("button")).toBeNull();
  });

  it("does not fire the click on Enter or Space when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Inscribirme
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Inscribirme" });
    expect(button).toBeDisabled();

    await user.tab();
    expect(button).not.toHaveFocus();
    button.focus();
    expect(button).not.toHaveFocus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("fires the click on Enter and Space when enabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Inscribirme</Button>);

    screen.getByRole("button", { name: "Inscribirme" }).focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");

    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
