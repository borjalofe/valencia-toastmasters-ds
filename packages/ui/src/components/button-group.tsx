import type { HTMLAttributes } from "react";

function cx(...classes: (string | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * The row never wraps: on a narrow screen it scrolls horizontally instead of
 * stacking, so contiguous buttons keep reading as one piece. The padding keeps
 * the focus ring inside the scroll area: the ring is drawn `outline-offset:
 * 2px` away with a 3 px width, so it reaches 5 px past the button and anything
 * less than `p-[5px]` would let the scroll container clip it.
 */
const GROUP_CLASSES = "flex w-fit max-w-full flex-nowrap items-stretch overflow-x-auto p-[5px]";

/**
 * Joined children. Only the outer corners keep `--radius-md`: every child
 * drops its radii and the first and last restore their outer pair, so a row of
 * three has two square seams and two rounded ends. Every child after the first
 * overlaps its leading edge by one pixel (`-ms-px`), which turns two adjacent
 * borders into a single seam. The important modifier beats the utilities
 * `Button` already carries, and the relative position plus `z-10` on the
 * focused child keeps its focus ring above the neighbour that would paint over
 * it.
 *
 * `Button` turns its own focus ring off (`outline-none`) and keeps only a
 * shadow ring, so the row restores the token focus rule on its children with
 * the important modifier, and drops the shadow ring to avoid painting two
 * rings on top of each other.
 */
const GROUP_CHILDREN_CLASSES = [
  "[&>*]:relative",
  "[&>*]:focus-visible:z-10",
  "[&>*]:focus-visible:ring-0!",
  "[&>*]:focus-visible:outline-solid!",
  "[&>*]:focus-visible:outline-[3px]!",
  "[&>*]:focus-visible:outline-offset-2!",
  "[&>*]:focus-visible:outline-ring!",
  "[&>*]:rounded-none!",
  "[&>*:first-child]:rounded-l-md!",
  "[&>*:last-child]:rounded-r-md!",
  "[&>*:not(:first-child)]:-ms-px",
].join(" ");

export type ButtonGroupProps = HTMLAttributes<HTMLDivElement> & {
  /** Accessible name of the group; `role="group"` needs one. */
  "aria-label": string;
};

/**
 * Row of contiguous `Button` controls held together as a single piece. The
 * root is a plain `div` with `role="group"`: the buttons stay independent
 * controls, `Tab` walks them in DOM order and the component adds no arrow key
 * handling and no pressed state, which belongs to `ToggleGroup`.
 */
export function ButtonGroup({ className, children, ...props }: ButtonGroupProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a <fieldset> would add form-grouping semantics and its default `min-inline-size: min-content`, which fights the `max-w-full` scroll container; a plain div with role="group" gives the same named group without either.
    <div
      role="group"
      data-slot="button-group"
      className={cx(GROUP_CLASSES, GROUP_CHILDREN_CLASSES, className)}
      {...props}
    >
      {children}
    </div>
  );
}

export type ButtonGroupTextProps = HTMLAttributes<HTMLDivElement>;

/**
 * Static label that shares the row with the buttons, for a caption or an
 * icon-led prefix. It fills the gap a button would take without being
 * focusable.
 */
export function ButtonGroupText({ className, ...props }: ButtonGroupTextProps) {
  return (
    <div
      data-slot="button-group-text"
      className={cx(
        "flex items-center gap-2 bg-muted px-4 text-sm font-medium text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export type ButtonGroupSeparatorProps = HTMLAttributes<HTMLDivElement> & {
  /** Axis of the line; vertical separates two buttons, horizontal two rows. */
  orientation?: "horizontal" | "vertical";
};

/**
 * Divider between two buttons of the group. `<hr>` already carries the
 * `separator` role, so the component only publishes the axis: vertical
 * separates two buttons in the row, horizontal separates two rows.
 */
export function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: ButtonGroupSeparatorProps) {
  return (
    <hr
      data-slot="button-group-separator"
      aria-orientation={orientation}
      className={cx(
        "self-stretch border-0 bg-border",
        orientation === "vertical" ? "w-px" : "h-px w-full",
        className,
      )}
      {...props}
    />
  );
}
