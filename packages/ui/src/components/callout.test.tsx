import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Callout } from "./callout";

const TITLE = "Próxima reunión de práctica";
const BODY = "El jueves a las 19:00 en el centro cultural.";

function root(container: HTMLElement): HTMLElement {
  const element = container.querySelector<HTMLElement>("[data-slot='callout']");
  if (!element) throw new Error("callout root not rendered");
  return element;
}

const PAIRS = [
  {
    variant: "info",
    surface: ["bg-info-surface", "text-info-surface-foreground"],
  },
  {
    variant: "success",
    surface: ["bg-success-surface", "text-success-surface-foreground"],
  },
  {
    variant: "warning",
    surface: ["bg-warning", "text-warning-foreground"],
  },
  {
    variant: "highlight",
    surface: ["bg-highlight-strong", "text-highlight-foreground"],
  },
] as const;

describe("Callout", () => {
  it("is not an alert and declares no live region", () => {
    const { container } = render(
      <Callout title={TITLE}>
        <p>{BODY}</p>
      </Callout>,
    );

    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
    expect(root(container)).not.toHaveAttribute("aria-live");
    expect(root(container)).not.toHaveAttribute("role");
    expect(screen.getByText(TITLE)).toHaveClass("font-semibold");
    expect(screen.getByText(BODY)).toBeInTheDocument();
  });

  it("paints each variant pair and never white on highlight-strong", () => {
    for (const { variant, surface } of PAIRS) {
      const { container, unmount } = render(<Callout variant={variant}>{BODY}</Callout>);
      const element = root(container);

      expect(element).toHaveAttribute("data-variant", variant);
      expect(element).toHaveClass(...surface);

      if (variant === "highlight") {
        expect(element).toHaveClass("bg-highlight-strong", "text-highlight-foreground");
        expect(element.className).not.toMatch(/text-white|text-\[var\(--brand-surface-0\)\]/);
      }

      unmount();
    }
  });

  it("carries the 4 px left rule on top of the 1 px surface border", () => {
    const { container } = render(<Callout>{BODY}</Callout>);

    expect(root(container)).toHaveClass("border", "border-l-4");
  });

  it("renders the CTA as a tertiary button link only when both label and href exist", () => {
    const { container, unmount } = render(
      <Callout ctaLabel="Reservar mi plaza" ctaHref="#inscripcion">
        {BODY}
      </Callout>,
    );

    const link = screen.getByRole("link", { name: "Reservar mi plaza" });
    expect(link).toHaveAttribute("href", "#inscripcion");
    expect(link).toHaveClass("bg-tertiary", "text-tertiary-foreground");
    unmount();

    const withoutHref = render(<Callout ctaLabel="Reservar mi plaza">{BODY}</Callout>);
    expect(withoutHref.queryByRole("link")).toBeNull();
    expect(root(withoutHref.container).querySelector("[data-slot='callout-cta']")).toBeNull();
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <Callout title={TITLE} ctaLabel="Reservar mi plaza" ctaHref="#inscripcion">
        <p>{BODY}</p>
      </Callout>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
