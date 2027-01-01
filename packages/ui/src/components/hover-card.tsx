"use client";

import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import type { ComponentProps } from "react";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

/**
 * Tarjeta de vista previa: superficie `--popover` con texto secundario
 * `--muted-foreground`, borde `--border`, `--radius-lg` y `--shadow-tooltip`,
 * en la capa `--z-overlay` (1030). El ancho por defecto es `w-64`.
 */
const CONTENT_CLASSES = [
  "z-[var(--z-overlay)] w-64 rounded-lg border border-border bg-popover p-4",
  "text-sm text-muted-foreground shadow-[var(--shadow-tooltip)]",
  "data-[state=open]:animate-[vtm-dialog-in_var(--duration-fast)_var(--ease-out)]",
  "data-[state=closed]:animate-[vtm-dialog-out_var(--duration-fast)_var(--ease-out)]",
  "motion-reduce:animate-none",
].join(" ");

/**
 * Raíz del hover card. Fija los retardos de Radix: `openDelay` 700 ms y
 * `closeDelay` 300 ms, sin temporizadores propios.
 */
export function HoverCard({
  openDelay = 700,
  closeDelay = 300,
  ...props
}: ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root openDelay={openDelay} closeDelay={closeDelay} {...props} />;
}

/**
 * Trigger del hover card. Es un enlace con su propio nombre accesible; el
 * componente no le agrega clases ni texto.
 */
export function HoverCardTrigger({
  className,
  ...props
}: ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" className={className} {...props} />
  );
}

/**
 * Contenido del hover card en un portal. No lleva controles enfocables: si
 * hace falta un botón, el patrón es `popover`.
 */
export function HoverCardContent({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  collisionPadding = 8,
  ...props
}: ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cx(CONTENT_CLASSES, className)}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  );
}
