import type { HTMLAttributes } from "react";

/**
 * SectionMenu is a row of in-page links, not a tab set and not a navigation
 * menu: the items are plain anchors, nothing is expanded or collapsed, and the
 * active link arrives as a prop instead of being tracked by a scroll spy.
 */

export type SectionMenuItem = {
  href: string;
  label: string;
};

type SectionMenuNameProps = {
  /** Accessible name of the `nav`, required so the landmark is announced. */
  navLabel: string;
};

export type SectionMenuProps = Omit<HTMLAttributes<HTMLDivElement>, "aria-label"> &
  SectionMenuNameProps & {
    items: readonly SectionMenuItem[];
    /** `href` of the current section; when it matches no item, none is active. */
    activeHref?: string;
  };

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

export function SectionMenu({
  items,
  activeHref,
  navLabel,
  className,
  ...props
}: SectionMenuProps) {
  return (
    <div data-slot="section-menu-frame" className={cx("relative", className)} {...props}>
      <nav
        aria-label={navLabel}
        data-slot="section-menu"
        className="overflow-x-auto bg-[var(--brand-surface-100)]"
      >
        <ul data-slot="section-menu-list" className="flex items-stretch">
          {items.map((item) => {
            const active = activeHref !== undefined && item.href === activeHref;
            return (
              <li key={item.href} data-slot="section-menu-item">
                <a
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  data-slot="section-menu-link"
                  className={cx(
                    "inline-flex h-11 items-center whitespace-nowrap border-b-2 px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <span
        aria-hidden="true"
        data-slot="section-menu-fade"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-8 bg-linear-to-l from-[var(--brand-surface-100)] to-transparent max-sm:block"
      />
    </div>
  );
}
