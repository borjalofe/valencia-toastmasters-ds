"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import { type ComponentProps, createContext, useContext, useId } from "react";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

/**
 * El anclaje lo resuelve Radix sobre `@floating-ui`: acá sólo van la superficie
 * `--popover`, el borde `--border`, `--radius-lg`, `--shadow-list-hover` y la
 * capa `--z-dropdown` (1000). El ancho por defecto es `w-72`; quien necesite
 * otro pasa un `w-*` en `className`.
 *
 * La entrada y la salida son las de `dialog` (`vtm-dialog-in`/`vtm-dialog-out`,
 * opacidad y escala 0.97) con `--duration-fast` y `--ease-out`, y se cancelan
 * con `prefers-reduced-motion`.
 */
const CONTENT_CLASSES = [
  "z-[var(--z-dropdown)] w-72",
  "rounded-lg border border-border bg-popover p-4 text-popover-foreground",
  "shadow-[var(--shadow-list-hover)]",
  "data-[state=open]:animate-[vtm-dialog-in_var(--duration-fast)_var(--ease-out)]",
  "data-[state=closed]:animate-[vtm-dialog-out_var(--duration-fast)_var(--ease-out)]",
  "motion-reduce:animate-none",
].join(" ");

/**
 * Radix no enlaza el contenido con el trigger por sí solo: `aria-labelledby`
 * sólo se escribe si hay un título dentro del popover, y Popover no lo lleva.
 * El componente genera un `id` estable para el trigger y lo usa como
 * `aria-labelledby` del contenido.
 */
const PopoverTriggerIdContext = createContext<string | undefined>(undefined);

export type PopoverProps = ComponentProps<typeof PopoverPrimitive.Root>;

export function Popover({ children, ...props }: PopoverProps) {
  const triggerId = useId();
  return (
    <PopoverTriggerIdContext.Provider value={triggerId}>
      <PopoverPrimitive.Root {...props}>{children}</PopoverPrimitive.Root>
    </PopoverTriggerIdContext.Provider>
  );
}

export function PopoverTrigger({
  className,
  ...props
}: ComponentProps<typeof PopoverPrimitive.Trigger>) {
  const triggerId = useContext(PopoverTriggerIdContext);
  return (
    <PopoverPrimitive.Trigger
      data-slot="popover-trigger"
      className={className}
      {...props}
      id={props.id ?? triggerId}
    />
  );
}

export function PopoverAnchor({
  className,
  ...props
}: ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" className={className} {...props} />;
}

export function PopoverClose({
  className,
  ...props
}: ComponentProps<typeof PopoverPrimitive.Close>) {
  return <PopoverPrimitive.Close data-slot="popover-close" className={className} {...props} />;
}

export type PopoverContentProps = ComponentProps<typeof PopoverPrimitive.Content>;

/**
 * `role="dialog"` y el `id` del contenido los escribe Radix; `aria-labelledby`
 * lo escribe el componente desde el `id` del trigger. `sideOffset` arranca en
 * 4, `collisionPadding` en 8 y `sticky` en `"always"`, así el contenido no se
 * despega de su trigger cuando hay que correrlo para que entre en el viewport.
 */
export function PopoverContent({
  className,
  align = "center",
  side = "bottom",
  sideOffset = 4,
  collisionPadding = 8,
  sticky = "always",
  ...props
}: PopoverContentProps) {
  const triggerId = useContext(PopoverTriggerIdContext);
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        sticky={sticky}
        aria-labelledby={props["aria-labelledby"] ?? triggerId}
        className={cx(CONTENT_CLASSES, className)}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}
