import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { HeroBanner } from "./hero-banner";

const TITLE = "Bienvenido a Valencia Toastmasters";
const PARAGRAPH = "Un club para practicar oratoria con feedback real.";
const IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";

function root(): HTMLElement {
  const element = document.querySelector<HTMLElement>("[data-slot='hero-banner']");
  if (!element) throw new Error("hero-banner root not rendered");
  return element;
}

describe("HeroBanner", () => {
  it("renders the title as the page h1 with no image and no CTA", async () => {
    const { container } = render(<HeroBanner title={TITLE} paragraph={PARAGRAPH} />);

    expect(screen.getByRole("heading", { level: 1, name: TITLE })).toBeInTheDocument();
    expect(screen.getByText(PARAGRAPH)).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(container.querySelector("[data-slot='hero-banner-image']")).toBeNull();
    expect(container.querySelector("[data-slot='hero-banner-scrim']")).toBeNull();
    expect(root()).toHaveClass("bg-primary", "text-primary-foreground");
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass(
      "text-7xl",
      "leading-tight",
      "text-primary-foreground",
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("paints the image under the scrim and links the CTA to its href", async () => {
    const { container } = render(
      <HeroBanner
        title={TITLE}
        paragraph={PARAGRAPH}
        imageSrc={IMAGE}
        imageAlt="Fondo decorativo"
        ctaLabel="Conocé la próxima reunión"
        ctaHref="#reunion"
      />,
    );

    const image = container.querySelector<HTMLImageElement>("[data-slot='hero-banner-image']");
    expect(image).not.toBeNull();
    expect(image?.getAttribute("src")).toBe(IMAGE);
    expect(image?.getAttribute("alt")).toBe("Fondo decorativo");

    const scrim = container.querySelector("[data-slot='hero-banner-scrim']");
    expect(scrim).not.toBeNull();
    expect(scrim).toHaveClass("bg-[var(--brand-scrim)]");
    expect(scrim).toHaveAttribute("aria-hidden", "true");

    expect(root()).not.toHaveClass("bg-primary");
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("text-[var(--brand-surface-0)]");
    expect(root()).toHaveClass("text-[var(--brand-surface-0)]");

    const cta = screen.getByRole("link", { name: "Conocé la próxima reunión" });
    expect(cta).toHaveAttribute("href", "#reunion");
    expect(cta).toHaveClass("rounded-pill", "min-h-11", "whitespace-nowrap");
    expect(cta).toHaveClass("bg-tertiary", "text-tertiary-foreground");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("marks the image as decorative when imageAlt is missing and skips the CTA without href", () => {
    const { container } = render(
      <HeroBanner title={TITLE} imageSrc={IMAGE} imageAlt={undefined} ctaLabel="Solo etiqueta" />,
    );

    const image = container.querySelector<HTMLImageElement>("[data-slot='hero-banner-image']");
    expect(image?.getAttribute("alt")).toBe("");
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText(PARAGRAPH)).not.toBeInTheDocument();
  });
});
