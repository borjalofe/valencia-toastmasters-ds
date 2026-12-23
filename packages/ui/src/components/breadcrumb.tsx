import type { AnchorHTMLAttributes, HTMLAttributes, LiHTMLAttributes } from "react";

/**
 * Plain HTML breadcrumb, no Radix primitive: `nav > ol > li`. The current item
 * is a `span` with `aria-current="page"`, never a link that points at the page
 * the reader is already on. Links read `--link`, `--link-visited` and
 * `--link-hover`. The separator is a `li` with `role="presentation"` and
 * `aria-hidden`, so it stays out of the accessibility tree.
 */
function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

type BreadcrumbNameProps =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-label"?: string; "aria-labelledby": string };

export type BreadcrumbProps = HTMLAttributes<HTMLElement> & BreadcrumbNameProps;

export function Breadcrumb({ className, ...props }: BreadcrumbProps) {
  return <nav data-slot="breadcrumb" className={cx("w-full text-sm", className)} {...props} />;
}

export type BreadcrumbListProps = HTMLAttributes<HTMLOListElement>;

export function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cx("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

export type BreadcrumbItemProps = LiHTMLAttributes<HTMLLIElement>;

export function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cx("inline-flex items-center gap-2", className)}
      {...props}
    />
  );
}

export type BreadcrumbLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return (
    <a
      data-slot="breadcrumb-link"
      className={cx(
        "text-link underline-offset-4 transition-colors hover:text-link-hover hover:underline visited:text-link-visited",
        className,
      )}
      {...props}
    />
  );
}

export type BreadcrumbPageProps = HTMLAttributes<HTMLSpanElement>;

export function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cx("font-medium text-foreground", className)}
      {...props}
    />
  );
}

export type BreadcrumbSeparatorProps = LiHTMLAttributes<HTMLLIElement>;

export function BreadcrumbSeparator({
  className,
  children = "/",
  ...props
}: BreadcrumbSeparatorProps) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cx("text-muted-foreground", className)}
      {...props}
    >
      {children}
    </li>
  );
}
