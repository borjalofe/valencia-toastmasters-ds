"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

/**
 * Telón `--brand-scrim` en la capa `--z-sheet` (1040): queda por debajo de los
 * modales (`--z-modal`, 1050) y por encima de `--z-overlay` (1030).
 */
const OVERLAY_CLASSES = [
  "fixed inset-0 z-[var(--z-sheet)] bg-[var(--brand-scrim)]",
  "data-[state=open]:animate-[vtm-overlay-in_150ms_ease-out]",
  "data-[state=closed]:animate-[vtm-overlay-out_120ms_ease-in]",
  "motion-reduce:animate-none",
].join(" ");

/**
 * Panel anclado a un borde: superficie `--popover` sobre `--popover-foreground`,
 * borde `--border` y sombra `--shadow-shell`, todo en la capa `--z-sheet`
 * (1040). `side` elige el borde y con él el ancho o el alto, el lado del borde
 * y los keyframes de entrada y salida.
 */
export const sheetContentVariants = cva(
  [
    "fixed z-[var(--z-sheet)] flex flex-col gap-4 overflow-y-auto p-6",
    "border-border bg-popover text-popover-foreground shadow-[var(--shadow-shell)]",
    "motion-reduce:animate-none",
  ].join(" "),
  {
    variants: {
      side: {
        right: [
          "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          "data-[state=open]:animate-[vtm-sheet-in-right_200ms_ease-out]",
          "data-[state=closed]:animate-[vtm-sheet-out-right_150ms_ease-in]",
        ].join(" "),
        left: [
          "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          "data-[state=open]:animate-[vtm-sheet-in-left_200ms_ease-out]",
          "data-[state=closed]:animate-[vtm-sheet-out-left_150ms_ease-in]",
        ].join(" "),
        top: [
          "inset-x-0 top-0 max-h-[80vh] w-full border-b",
          "data-[state=open]:animate-[vtm-sheet-in-top_200ms_ease-out]",
          "data-[state=closed]:animate-[vtm-sheet-out-top_150ms_ease-in]",
        ].join(" "),
        bottom: [
          "inset-x-0 bottom-0 max-h-[80vh] w-full border-t",
          "data-[state=open]:animate-[vtm-sheet-in-bottom_200ms_ease-out]",
          "data-[state=closed]:animate-[vtm-sheet-out-bottom_150ms_ease-in]",
        ].join(" "),
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

export type SheetSide = NonNullable<VariantProps<typeof sheetContentVariants>["side"]>;

/**
 * Botón de cierre del panel: icono `X` con el texto `Cerrar` sólo para lectores
 * de pantalla. El anillo de foco es el `:focus-visible` de la capa base, que
 * pinta `--ring` a 3 px con 2 px de offset.
 */
const CLOSE_BUTTON_CLASSES = [
  "absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-sm",
  "text-muted-foreground transition-colors hover:text-foreground",
].join(" ");

export const Sheet = DialogPrimitive.Root;

export type SheetProps = ComponentProps<typeof DialogPrimitive.Root>;

export function SheetTrigger({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" className={className} {...props} />;
}

export function SheetClose({ className, ...props }: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="sheet-close" className={className} {...props} />;
}

export function SheetPortal(props: ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal {...props} />;
}

export function SheetOverlay({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cx(OVERLAY_CLASSES, className)}
      {...props}
    />
  );
}

export interface SheetContentProps
  extends ComponentProps<typeof DialogPrimitive.Content>,
    VariantProps<typeof sheetContentVariants> {
  /** Dibuja un `SheetClose` con icono `X` en la esquina; por defecto `true`. */
  showCloseButton?: boolean;
}

/**
 * `role="dialog"`, `aria-labelledby` y `aria-describedby` los escribe Radix;
 * `aria-modal` no: `@radix-ui/react-dialog` 1.3.8 no lo emite, así que se fija
 * acá en `true` y quien lo usa puede sobreescribirlo pasando la prop.
 */
export function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <DialogPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        aria-modal="true"
        className={cx(sheetContentVariants({ side }), className)}
        {...props}
      >
        {showCloseButton ? (
          <SheetClose className={CLOSE_BUTTON_CLASSES}>
            <X aria-hidden="true" className="size-4" />
            <span className="sr-only">Cerrar</span>
          </SheetClose>
        ) : null}
        {children}
      </DialogPrimitive.Content>
    </SheetPortal>
  );
}

export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cx("flex flex-col gap-2 pr-10", className)}
      {...props}
    />
  );
}

export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cx("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export interface SheetTitleProps
  extends Omit<ComponentProps<typeof DialogPrimitive.Title>, "children"> {
  /** El título es la única fuente del nombre accesible: no se puede omitir. */
  children: ReactNode;
}

export function SheetTitle({ className, ...props }: SheetTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="sheet-title"
      className={cx("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

export function SheetDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="sheet-description"
      className={cx("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
