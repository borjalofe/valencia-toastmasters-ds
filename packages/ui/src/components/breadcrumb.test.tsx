import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";

function Migas() {
  return (
    <Breadcrumb aria-label="Ruta de navegación">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/actividades">Actividades</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Reuniones</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

describe("Breadcrumb", () => {
  it("keeps the nav > ol > li structure and closes with a span page", () => {
    render(<Migas />);

    const nav = screen.getByRole("navigation", { name: "Ruta de navegación" });
    expect(nav).toHaveAttribute("data-slot", "breadcrumb");

    const list = nav.querySelector("ol");
    expect(list).toHaveAttribute("data-slot", "breadcrumb-list");
    expect(list?.parentElement).toBe(nav);

    const items = Array.from(list?.children ?? []).filter(
      (child) => child.getAttribute("data-slot") === "breadcrumb-item",
    );
    expect(items).toHaveLength(3);
    for (const item of items) {
      expect(item.tagName).toBe("LI");
    }

    const current = screen.getByText("Reuniones");
    expect(current.tagName).toBe("SPAN");
    expect(current).toHaveAttribute("aria-current", "page");
    expect(current).toHaveAttribute("data-slot", "breadcrumb-page");
  });

  it("reads the three link tokens on the anchor", () => {
    render(<Migas />);

    const link = screen.getByRole("link", { name: "Inicio" });
    expect(link).toHaveAttribute("data-slot", "breadcrumb-link");
    expect(link.className).toContain("text-link");
    expect(link.className).toContain("visited:text-link-visited");
    expect(link.className).toContain("hover:text-link-hover");
  });

  it("hides the separator from the accessibility tree", () => {
    render(<Migas />);

    const separators = document.querySelectorAll("[data-slot='breadcrumb-separator']");
    expect(separators).toHaveLength(2);
    for (const separator of separators) {
      expect(separator.tagName).toBe("LI");
      expect(separator).toHaveAttribute("role", "presentation");
      expect(separator).toHaveAttribute("aria-hidden", "true");
    }
    expect(screen.queryAllByRole("listitem")).toHaveLength(3);
  });

  it("stays axe clean", async () => {
    const { container } = render(<Migas />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
