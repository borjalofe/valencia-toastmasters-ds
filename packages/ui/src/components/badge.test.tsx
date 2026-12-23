import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Badge } from "./badge";

type BadgeVariant = "default" | "highlight" | "outline" | "label";

const VARIANTS: { variant: BadgeVariant; expected: string[] }[] = [
  { variant: "default", expected: ["bg-brand-maroon-500", "text-[var(--brand-surface-0)]"] },
  { variant: "highlight", expected: ["bg-highlight", "text-highlight-foreground"] },
  { variant: "outline", expected: ["border-border", "text-foreground"] },
  { variant: "label", expected: ["border-border", "text-foreground"] },
];

describe("Badge", () => {
  it("renders a span with no role, no click handler and the shared shape", () => {
    render(<Badge>Nuevo</Badge>);

    const badge = screen.getByText("Nuevo");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).toHaveAttribute("data-slot", "badge");
    expect(badge).not.toHaveAttribute("role");
    expect(badge).not.toHaveAttribute("onclick");
    expect(badge.className).toContain("rounded-sm");
    expect(badge.className).toContain("text-caption");
  });

  for (const { variant, expected } of VARIANTS) {
    it(`applies the token pair of the ${variant} variant`, () => {
      render(<Badge variant={variant}>Etiqueta</Badge>);

      const badge = screen.getByText("Etiqueta");
      for (const name of expected) {
        expect(badge.className, name).toContain(name);
      }
      expect(badge.className).not.toContain("highlight-strong");
      expect(badge.className).not.toContain("text-white");
    });
  }

  it("combines uppercase and tracking-caps only in the label variant", () => {
    render(
      <>
        <Badge variant="label">Etiqueta</Badge>
        <Badge variant="default">Plano</Badge>
      </>,
    );

    const label = screen.getByText("Etiqueta");
    expect(label.className).toContain("uppercase");
    expect(label.className).toContain("tracking-caps");
    expect(screen.getByText("Plano").className).not.toContain("uppercase");
  });

  it("stays axe clean in every variant", async () => {
    const { container } = render(
      <>
        <Badge variant="default">Nuevo</Badge>
        <Badge variant="highlight">Destacado</Badge>
        <Badge variant="outline">Borrador</Badge>
        <Badge variant="label">Sesión</Badge>
      </>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
