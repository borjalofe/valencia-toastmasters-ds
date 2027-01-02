"use client";

import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import type { ComponentProps } from "react";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

const CONTENT_CLASSES = [
  "z-[var(--z-overlay)] rounded-md border border-border bg-popover px-3 py-1.5",
  "text-sm text-popover-foreground shadow-[var(--shadow-tooltip)]",
  "data-[state=delayed-open]:animate-[vtm-dialog-in_var(--duration-fast)_var(--ease-out)]",
  "data-[state=instant-open]:animate-[vtm-dialog-in_var(--duration-fast)_var(--ease-out)]",
  "data-[state=closed]:animate-[vtm-dialog-out_var(--duration-fast)_var(--ease-out)]",
  "motion-reduce:animate-none",
].join(" ");

/**
 * Proveedor del tooltip. Fija los retardos de Radix: `delayDuration` 700 ms y
 * `skipDelayDuration` 300 ms, sin temporizadores propios.
 */
export function TooltipProvider({
  delayDuration = 700,
  skipDelayDuration = 300,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      delayDuration={delayDuration}
      skipDelayDuration={skipDelayDuration}
      {...props}
    />
  );
}

/**
 * Raíz del tooltip. No renderiza DOM: Radix enlaza el trigger y el contenido
 * por `aria-describedby` y le pone `role="tooltip"` al contenido.
 */
export function Tooltip(props: ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root {...props} />;
}

/**
 * Trigger del tooltip. Conserva su nombre accesible propio: el tooltip solo
 * agrega la descripción.
 */
export function TooltipTrigger({
  className,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" className={className} {...props} />;
}

/**
 * Contenido del tooltip en un portal. Es una ayuda breve y no lleva controles
 * enfocables: si hace falta un botón o un enlace, el patrón es `popover`.
 */
export function TooltipContent({
  className,
  side = "top",
  align = "center",
  sideOffset = 4,
  collisionPadding = 8,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cx(CONTENT_CLASSES, className)}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}
