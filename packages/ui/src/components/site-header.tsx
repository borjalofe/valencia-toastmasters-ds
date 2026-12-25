"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Button } from "./button";
import { Input } from "./input";

/**
 * SiteHeader is the brand header bar: a maroon strip that stays on top, a
 * desktop navigation with disclosures whose submenus open on click, Enter,
 * Space or arrow keys (never on hover), a searchbox built from `Input` and
 * `Button`, and an independent mobile disclosure.
 *
 * The links and the mobile toggle sit on the maroon bar, so they paint their
 * focus ring in `--brand-surface-0`; the search input and its button sit on a
 * light surface and keep the default page ring, which stays visible there.
 */

export type SiteHeaderLink = {
  href: string;
  label: string;
};

export type SiteHeaderNavItem = {
  href: string;
  label: string;
  /** Sections of this entry; when present the entry opens a disclosure. */
  children?: readonly SiteHeaderLink[];
};

export type SiteHeaderProps = {
  /** Site name shown as the brand link. */
  siteName: string;
  /** Navigation entries of the bar. */
  items: readonly SiteHeaderNavItem[];
  /** Destination of the brand link. */
  homeHref?: string;
  /** Accessible name of the navigation landmark. */
  navLabel?: string;
  /** Accessible name shared by the search landmark and the searchbox. */
  searchLabel?: string;
  /** Accessible name of the mobile disclosure button. */
  menuLabel?: string;
  /** Text of the search submit button. */
  searchButtonLabel?: string;
  /** Placeholder of the search input. */
  searchPlaceholder?: string;
  /** Called with the query when the search form is submitted. */
  onSearch?: (query: string) => void;
  className?: string;
};

const LINK_CLASSES =
  "inline-flex items-center rounded-sm px-3 py-2 text-sm font-medium text-[var(--brand-surface-0)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-surface-0)]";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

function linksIn(container: HTMLElement | null): HTMLElement[] {
  if (!container) {
    return [];
  }
  return Array.from(container.querySelectorAll<HTMLElement>("[data-slot='site-header-link']"));
}

/**
 * Arrow keys, Home, End and Escape over the links of one panel. Returns true
 * when the event was consumed so callers can stop there.
 */
function moveFocusWithin(
  event: KeyboardEvent<HTMLElement>,
  container: HTMLElement | null,
  onEscape: () => void,
): void {
  const links = linksIn(container);
  if (links.length === 0) {
    return;
  }
  const current = links.indexOf(document.activeElement as HTMLElement);
  const moveTo = (index: number) => {
    event.preventDefault();
    links[index]?.focus();
  };

  switch (event.key) {
    case "ArrowDown":
      moveTo((current + 1) % links.length);
      break;
    case "ArrowUp":
      moveTo(current <= 0 ? links.length - 1 : current - 1);
      break;
    case "Home":
      moveTo(0);
      break;
    case "End":
      moveTo(links.length - 1);
      break;
    case "Escape":
      event.preventDefault();
      onEscape();
      break;
    default:
      break;
  }
}

function MenuIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M3 5h14M3 10h14M3 15h14" />
    </svg>
  );
}

export function SiteHeader({
  siteName,
  items,
  homeHref = "/",
  navLabel = "Principal",
  searchLabel = "Buscar",
  menuLabel = "Menú",
  searchButtonLabel = "Buscar",
  searchPlaceholder = "Buscar en el sitio",
  onSearch,
  className,
}: SiteHeaderProps) {
  const baseId = useId();
  const mobilePanelId = `${baseId}-panel`;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const submenuRefs = useRef<Array<HTMLUListElement | null>>([]);
  const disclosureRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const pendingSubmenuFocus = useRef<number | null>(null);
  const pendingMobileFocus = useRef(false);

  useEffect(() => {
    if (pendingSubmenuFocus.current === null || openIndex !== pendingSubmenuFocus.current) {
      return;
    }
    pendingSubmenuFocus.current = null;
    linksIn(submenuRefs.current[openIndex] ?? null)[0]?.focus();
  }, [openIndex]);

  useEffect(() => {
    if (!mobileOpen || !pendingMobileFocus.current) {
      return;
    }
    pendingMobileFocus.current = false;
    linksIn(mobilePanelRef.current)[0]?.focus();
  }, [mobileOpen]);

  const submenuId = (index: number) => `${baseId}-submenu-${index}`;

  function closeSubmenu(index: number) {
    setOpenIndex(null);
    disclosureRefs.current[index]?.focus();
  }

  function closeMobile() {
    setMobileOpen(false);
    mobileToggleRef.current?.focus();
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSearch?.(String(data.get("q") ?? ""));
  }

  return (
    <header
      data-slot="site-header"
      className={cx(
        "sticky top-0 z-[var(--z-sticky)] h-[var(--site-header-height)] bg-brand-maroon-600 bg-linear-to-r from-brand-maroon-400 to-brand-maroon-700",
        className,
      )}
    >
      <div
        data-slot="site-header-bar"
        className="mx-auto flex h-full max-w-[var(--container-nav)] items-center gap-3 px-4"
      >
        <a
          data-slot="site-header-brand"
          href={homeHref}
          className={cx(LINK_CLASSES, "text-base font-semibold")}
        >
          {siteName}
        </a>

        <nav aria-label={navLabel} data-slot="site-header-nav" className="ml-auto hidden md:block">
          <ul data-slot="site-header-nav-list" className="flex items-center gap-1">
            {items.map((item, index) => {
              const panelId = submenuId(index);
              const expanded = openIndex === index;
              const hasChildren = (item.children?.length ?? 0) > 0;

              if (!hasChildren) {
                return (
                  <li key={item.href}>
                    <a data-slot="site-header-link" href={item.href} className={LINK_CLASSES}>
                      {item.label}
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.href} className="relative">
                  <button
                    ref={(node) => {
                      disclosureRefs.current[index] = node;
                    }}
                    type="button"
                    data-slot="site-header-disclosure"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    className={LINK_CLASSES}
                    onClick={() => setOpenIndex(expanded ? null : index)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown") {
                        event.preventDefault();
                        if (expanded) {
                          linksIn(submenuRefs.current[index] ?? null)[0]?.focus();
                        } else {
                          pendingSubmenuFocus.current = index;
                          setOpenIndex(index);
                        }
                      } else if (event.key === "Escape" && expanded) {
                        event.preventDefault();
                        setOpenIndex(null);
                      }
                    }}
                  >
                    {item.label}
                  </button>
                  <ul
                    ref={(node) => {
                      submenuRefs.current[index] = node;
                    }}
                    id={panelId}
                    hidden={!expanded}
                    data-slot="site-header-submenu"
                    className="absolute left-0 top-full z-[var(--z-sticky)] min-w-48 rounded-md border border-border bg-background p-1 shadow-card"
                  >
                    {item.children?.map((child) => (
                      <li key={child.href}>
                        <a
                          data-slot="site-header-link"
                          href={child.href}
                          className="block rounded-sm px-3 py-2 text-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          onKeyDown={(event) =>
                            moveFocusWithin(event, submenuRefs.current[index] ?? null, () =>
                              closeSubmenu(index),
                            )
                          }
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* biome-ignore lint/a11y/useSemanticElements: the <search> element is not implemented in jsdom 31, which the vitest suite runs on; role="search" gives the same landmark name in the browser. */}
        <form
          role="search"
          aria-label={searchLabel}
          data-slot="site-header-search"
          className="ml-auto flex items-center gap-2 md:ml-0"
          onSubmit={onSubmit}
        >
          <Input
            type="search"
            name="q"
            aria-label={searchLabel}
            placeholder={searchPlaceholder}
            data-slot="site-header-search-input"
            className="h-9 w-32 border-transparent bg-[var(--brand-surface-0)] text-foreground sm:w-44"
          />
          <Button type="submit" variant="outline" size="sm" data-slot="site-header-search-button">
            {searchButtonLabel}
          </Button>
        </form>

        <button
          ref={mobileToggleRef}
          type="button"
          data-slot="site-header-toggle"
          aria-label={menuLabel}
          aria-expanded={mobileOpen}
          aria-controls={mobilePanelId}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-[var(--brand-surface-0)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-surface-0)] md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              if (mobileOpen) {
                linksIn(mobilePanelRef.current)[0]?.focus();
              } else {
                pendingMobileFocus.current = true;
                setMobileOpen(true);
              }
            } else if (event.key === "Escape" && mobileOpen) {
              event.preventDefault();
              setMobileOpen(false);
            }
          }}
        >
          <MenuIcon />
        </button>
      </div>

      <div
        id={mobilePanelId}
        ref={mobilePanelRef}
        hidden={!mobileOpen}
        data-slot="site-header-panel"
        className="border-t border-brand-maroon-700 bg-brand-maroon-600 md:hidden"
      >
        <ul
          data-slot="site-header-panel-list"
          className="mx-auto flex max-w-[var(--container-nav)] flex-col gap-1 px-4 py-3"
        >
          {items.map((item) => (
            <li key={item.href}>
              <a
                data-slot="site-header-link"
                href={item.href}
                className={LINK_CLASSES}
                onKeyDown={(event) => moveFocusWithin(event, mobilePanelRef.current, closeMobile)}
              >
                {item.label}
              </a>
              {item.children?.length ? (
                <ul className="flex flex-col gap-1 pl-4">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <a
                        data-slot="site-header-link"
                        href={child.href}
                        className={LINK_CLASSES}
                        onKeyDown={(event) =>
                          moveFocusWithin(event, mobilePanelRef.current, closeMobile)
                        }
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
