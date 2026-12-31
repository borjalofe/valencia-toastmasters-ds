"use client";

import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import type { ComponentProps, ReactNode } from "react";
import { Button, type ButtonProps } from "./button";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

/** Mismo telón que `dialog`: `--brand-scrim` al nivel `--z-modal` (1050). */
const OVERLAY_CLASSES = [
  "fixed inset-0 z-[var(--z-modal)] bg-[var(--brand-scrim)]",
  "data-[state=open]:animate-[vtm-overlay-in_150ms_ease-out]",
  "data-[state=closed]:animate-[vtm-overlay-out_120ms_ease-in]",
  "motion-reduce:animate-none",
].join(" ");

/**
 * Superficie de confirmación: `--popover` sobre `--popover-foreground`, borde
 * `--border` y `--radius-xl`. Radix pone `role="alertdialog"`; `aria-modal` no
 * lo emite `@radix-ui/react-alert-dialog` 1.2.8, así que se escribe acá.
 */
const CONTENT_CLASSES = [
  "fixed top-1/2 left-1/2 z-[var(--z-modal)]",
  "-translate-x-1/2 -translate-y-1/2",
  "flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-lg flex-col gap-4 overflow-y-auto",
  "rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-lg",
  "data-[state=open]:animate-[vtm-dialog-in_150ms_ease-out]",
  "data-[state=closed]:animate-[vtm-dialog-out_120ms_ease-in]",
  "motion-reduce:animate-none",
].join(" ");

export const AlertDialog = AlertDialogPrimitive.Root;

export type AlertDialogProps = ComponentProps<typeof AlertDialogPrimitive.Root>;

export function AlertDialogTrigger({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return (
    <AlertDialogPrimitive.Trigger
      data-slot="alert-dialog-trigger"
      className={className}
      {...props}
    />
  );
}

export function AlertDialogPortal(props: ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return <AlertDialogPrimitive.Portal {...props} />;
}

export function AlertDialogOverlay({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cx(OVERLAY_CLASSES, className)}
      {...props}
    />
  );
}

/**
 * `role="alertdialog"`, `aria-labelledby` y `aria-describedby` los escribe
 * Radix; `aria-modal="true"` lo escribe este componente y el llamador puede
 * sobreescribirlo pasando la prop.
 */
export function AlertDialogContent({
  className,
  children,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Content>) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        aria-modal="true"
        className={cx(CONTENT_CLASSES, className)}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
  );
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cx("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cx("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export interface AlertDialogTitleProps
  extends Omit<ComponentProps<typeof AlertDialogPrimitive.Title>, "children"> {
  /** El título es la única fuente del nombre accesible: no se puede omitir. */
  children: ReactNode;
}

export function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cx("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cx("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

/**
 * Acción de confirmación: `Button` con la variante `destructive` (par
 * `--destructive` y `--destructive-foreground`) por defecto; el llamador puede
 * pedir otra variante. `asChild` de Radix deja el `Button` como nodo real, así
 * que `data-slot` y las clases llegan al mismo `<button>`.
 */
export function AlertDialogAction({ variant = "destructive", ...props }: ButtonProps) {
  return (
    <AlertDialogPrimitive.Action asChild>
      <Button data-slot="alert-dialog-action" variant={variant} {...props} />
    </AlertDialogPrimitive.Action>
  );
}

/**
 * Cancelar: `Button` con la variante `outline`. Radix enfoca este botón al
 * abrir (`cancelRef.current?.focus()`), por eso el `ref` tiene que llegar al
 * `<button>`: `Button` lo reenvía con el resto de props de React 19.
 */
export function AlertDialogCancel({ variant = "outline", ...props }: ButtonProps) {
  return (
    <AlertDialogPrimitive.Cancel asChild>
      <Button data-slot="alert-dialog-cancel" variant={variant} {...props} />
    </AlertDialogPrimitive.Cancel>
  );
}
