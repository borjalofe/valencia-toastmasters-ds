import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { SectionMenu, type SectionMenuItem } from "./section-menu";

const ITEMS: readonly SectionMenuItem[] = [
  { href: "#sobre-la-reunion", label: "Sobre la reunión" },
  { href: "#roles", label: "Roles" },
  { href: "#calendario", label: "Calendario" },
];

function Secciones({ activeHref }: { activeHref?: string }) {
  return <SectionMenu items={ITEMS} activeHref={activeHref} navLabel="Secciones de la página" />;
}

describe("SectionMenu", () => {
  it("exposes a named navigation landmark with one link per item", () => {
    render(<Secciones activeHref="#roles" />);

    const nav = screen.getByRole("navigation", { name: "Secciones de la página" });
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(ITEMS.length);
    for (const [index, item] of ITEMS.entries()) {
      expect(links[index]).toHaveTextContent(item.label);
      expect(links[index]).toHaveAttribute("href", item.href);
      expect(nav).toContainElement(links[index] as HTMLElement);
    }
  });

  it("marks only the active item with aria-current", () => {
    render(<Secciones activeHref="#roles" />);

    const current = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("aria-current") === "page");
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent("Roles");
  });

  it("marks no item when activeHref matches nothing", () => {
    render(<Secciones activeHref="#fuera-de-la-lista" />);

    for (const link of screen.getAllByRole("link")) {
      expect(link).not.toHaveAttribute("aria-current");
    }
  });

  it("paints the row, the active edge and the horizontal scroll with their tokens", () => {
    render(<Secciones activeHref="#roles" />);

    const nav = screen.getByRole("navigation", { name: "Secciones de la página" });
    expect(nav).toHaveClass("overflow-x-auto", "bg-[var(--brand-surface-100)]");
    expect(screen.getByRole("link", { name: "Roles" })).toHaveClass("border-primary");
    expect(screen.getByRole("link", { name: "Calendario" })).toHaveClass("border-transparent");
  });

  it("stays axe clean", async () => {
    const { container } = render(<Secciones activeHref="#roles" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
