import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { SiteHeader, type SiteHeaderNavItem } from "./site-header";

const ITEMS: readonly SiteHeaderNavItem[] = [
  { href: "/", label: "Inicio" },
  {
    href: "/la-reunion",
    label: "La reunión",
    children: [
      { href: "/la-reunion/roles", label: "Roles" },
      { href: "/la-reunion/calendario", label: "Calendario" },
    ],
  },
  { href: "/contacto", label: "Contacto" },
];

function nav(): HTMLElement {
  return screen.getByRole("navigation", { name: "Principal" });
}

function renderHeader(props: { onSearch?: (query: string) => void } = {}) {
  return render(
    <SiteHeader siteName="Valencia Toastmasters" items={ITEMS} onSearch={props.onSearch} />,
  );
}

describe("SiteHeader", () => {
  it("exposes the banner, the Principal navigation and the Buscar searchbox", () => {
    renderHeader();

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(nav()).toBeInTheDocument();
    expect(screen.getByRole("searchbox", { name: "Buscar" })).toHaveAttribute("type", "search");
    expect(screen.getByRole("search", { name: "Buscar" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Buscar" })).toBeInTheDocument();
  });

  it("paints the sticky maroon bar with the gradient and the nav container token", () => {
    renderHeader();

    const header = screen.getByRole("banner");
    expect(header).toHaveClass(
      "sticky",
      "top-0",
      "z-[var(--z-sticky)]",
      "h-[var(--site-header-height)]",
      "bg-brand-maroon-600",
      "from-brand-maroon-400",
      "to-brand-maroon-700",
    );
    expect(header.querySelector("[data-slot='site-header-bar']")).toHaveClass(
      "max-w-[var(--container-nav)]",
    );
    expect(screen.getByRole("link", { name: "Valencia Toastmasters" })).toHaveClass(
      "focus-visible:ring-[var(--brand-surface-0)]",
    );
  });

  it("keeps the submenu closed on hover and opens it on click", async () => {
    const user = userEvent.setup();
    renderHeader();

    const disclosure = screen.getByRole("button", { name: "La reunión" });
    const panelId = disclosure.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();
    expect(document.getElementById(panelId as string)).toHaveAttribute("hidden");

    await user.hover(disclosure);
    expect(disclosure).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById(panelId as string)).toHaveAttribute("hidden");

    await user.click(disclosure);
    expect(disclosure).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById(panelId as string)).not.toHaveAttribute("hidden");
  });

  it("opens the submenu with Enter, Space and ArrowDown and closes it with Escape", async () => {
    const user = userEvent.setup();
    renderHeader();

    const disclosure = screen.getByRole("button", { name: "La reunión" });

    disclosure.focus();
    await user.keyboard("{Enter}");
    expect(disclosure).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(disclosure).toHaveAttribute("aria-expanded", "false");
    expect(disclosure).toHaveFocus();

    await user.keyboard(" ");
    expect(disclosure).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(disclosure).toHaveAttribute("aria-expanded", "false");

    await user.keyboard("{ArrowDown}");
    expect(disclosure).toHaveAttribute("aria-expanded", "true");
    expect(within(nav()).getByRole("link", { name: "Roles" })).toHaveFocus();
  });

  it("walks the submenu links with the arrow keys and returns focus to its button on Escape", async () => {
    const user = userEvent.setup();
    renderHeader();

    const disclosure = screen.getByRole("button", { name: "La reunión" });
    const roles = within(nav()).getByRole("link", { name: "Roles", hidden: true });
    const calendario = within(nav()).getByRole("link", { name: "Calendario", hidden: true });

    disclosure.focus();
    await user.keyboard("{ArrowDown}");
    expect(roles).toHaveFocus();

    await user.keyboard("{ArrowDown}");
    expect(calendario).toHaveFocus();

    await user.keyboard("{ArrowUp}");
    expect(roles).toHaveFocus();

    await user.keyboard("{End}");
    expect(calendario).toHaveFocus();

    await user.keyboard("{Home}");
    expect(roles).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(disclosure).toHaveAttribute("aria-expanded", "false");
    expect(disclosure).toHaveFocus();
  });

  it("links the mobile disclosure to its panel and gives the focus back on Escape", async () => {
    const user = userEvent.setup();
    renderHeader();

    const toggle = screen.getByRole("button", { name: "Menú" });
    const panel = document.getElementById(toggle.getAttribute("aria-controls") as string);
    expect(panel).toBeTruthy();
    expect(panel).toHaveAttribute("hidden");

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveAttribute("hidden");

    await user.keyboard("{ArrowDown}");
    const panelLinks = Array.from(
      (panel as HTMLElement).querySelectorAll<HTMLElement>("[data-slot='site-header-link']"),
    );
    expect(panelLinks[0]).toHaveFocus();

    await user.keyboard("{ArrowDown}");
    expect(panelLinks[1]).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();

    toggle.focus();
    await user.keyboard("{ArrowDown}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(panelLinks[0]).toHaveFocus();
  });

  it("hands the query to onSearch when the form is submitted", async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    renderHeader({ onSearch });

    const searchbox = screen.getByRole("searchbox", { name: "Buscar" });
    await user.type(searchbox, "reuniones");
    await user.click(screen.getByRole("button", { name: "Buscar" }));

    expect(onSearch).toHaveBeenCalledWith("reuniones");
  });

  it("stays axe clean with the submenu and the mobile panel open", async () => {
    const user = userEvent.setup();
    const { container } = renderHeader();

    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: "La reunión" }));
    await user.click(screen.getByRole("button", { name: "Menú" }));

    expect(await axe(container)).toHaveNoViolations();
  });
});
