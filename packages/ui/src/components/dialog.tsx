"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

/** Telón `--brand-scrim` al mismo nivel que el modal, `--z-modal` (1050). */
const OVERLAY_CLASSES = [
  "fixed inset-0 z-[var(--z-modal)] bg-[var(--brand-scrim)]",
  "data-[state=open]:animate-[vtm-overlay-in_150ms_ease-out]",
  "data-[state=closed]:animate-[vtm-overlay-out_120ms_ease-in]",
  "motion-reduce:animate-none",
].join(" ");

/**
 * Superficie `--popover` sobre `--popover-foreground`, borde `--border` y
 * `--radius-xl`, centrada y con el mismo `--z-modal` que el telón. `size`
 * cambia sólo el ancho máximo; `full` ocupa toda la ventana y para eso anula
 * las utilidades base con `!`, porque el proyecto no usa `tailwind-merge`.
 */
const CONTENT_CLASSES = [
  "fixed top-1/2 left-1/2 z-[var(--z-modal)]",
  "-translate-x-1/2 -translate-y-1/2",
  "flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] flex-col gap-4 overflow-y-auto",
  "rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-lg",
  "data-[state=open]:animate-[vtm-dialog-in_150ms_ease-out]",
  "data-[state=closed]:animate-[vtm-dialog-out_120ms_ease-in]",
  "motion-reduce:animate-none",
].join(" ");

export const dialogContentVariants = cva(CONTENT_CLASSES, {
  variants: {
    size: {
      sm: "max-w-sm",
      default: "max-w-lg",
      lg: "max-w-3xl",
      full: "!h-[100dvh] !max-h-none !w-screen !max-w-none !rounded-none",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type DialogContentSize = NonNullable<VariantProps<typeof dialogContentVariants>["size"]>;

/**
 * Botón de cierre del contenido. No apaga el outline global: el anillo de
 * foco es el `:focus-visible` de la capa base, que pinta `--ring` a 3 px con
 * 2 px de offset, así que no duplica el anillo con `ring-*`.
 */
const CLOSE_BUTTON_CLASSES = [
  "absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-sm",
  "text-muted-foreground transition-colors hover:text-foreground",
].join(" ");

export const Dialog = DialogPrimitive.Root;

export type DialogProps = ComponentProps<typeof DialogPrimitive.Root>;

export function DialogTrigger({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" className={className} {...props} />;
}

export function DialogPortal(props: ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal {...props} />;
}

export function DialogOverlay({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cx(OVERLAY_CLASSES, className)}
      {...props}
    />
  );
}

export function DialogClose({ className, ...props }: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" className={className} {...props} />;
}

export interface DialogContentProps
  extends ComponentProps<typeof DialogPrimitive.Content>,
    VariantProps<typeof dialogContentVariants> {
  /** Dibuja un `DialogClose` con icono `X` en la esquina; por defecto `true`. */
  showCloseButton?: boolean;
}

/**
 * `role="dialog"`, `aria-labelledby` y `aria-describedby` los escribe Radix;
 * `aria-modal` no: `@radix-ui/react-dialog` 1.3.8 no lo emite, así que se fija
 * acá en `true` y quien lo usa puede sobreescribirlo pasando la prop.
 */
export function DialogContent({
  className,
  children,
  size,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        aria-modal="true"
        className={cx(dialogContentVariants({ size }), className)}
        {...props}
      >
        {showCloseButton ? (
          <DialogClose className={CLOSE_BUTTON_CLASSES}>
            <X aria-hidden="true" className="size-4" />
            <span className="sr-only">Cerrar</span>
          </DialogClose>
        ) : null}
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cx("flex flex-col gap-2 pr-10", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cx("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export interface DialogTitleProps
  extends Omit<ComponentProps<typeof DialogPrimitive.Title>, "children"> {
  /** El título es la única fuente del nombre accesible: no se puede omitir. */
  children: ReactNode;
}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cx("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cx("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
