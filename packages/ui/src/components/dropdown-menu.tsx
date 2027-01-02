"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { cva } from "class-variance-authority";
import { Check, ChevronRight, Circle } from "lucide-react";
import type { ComponentProps } from "react";

function cx(base: string, ...rest: Array<string | undefined | false>): string {
  return [base, ...rest.filter(Boolean)].join(" ");
}

const CONTENT_CLASSES = [
  "z-[var(--z-dropdown)] min-w-[8rem] overflow-hidden rounded-lg border border-border",
  "bg-popover p-1 text-popover-foreground shadow-[var(--shadow-list-hover)]",
  "data-[state=open]:animate-[vtm-dialog-in_var(--duration-fast)_var(--ease-out)]",
  "data-[state=closed]:animate-[vtm-dialog-out_var(--duration-fast)_var(--ease-out)]",
  "motion-reduce:animate-none",
].join(" ");

const itemVariants = cva(
  [
    "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5",
    "text-sm outline-hidden data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    "data-[disabled]:text-muted-foreground",
    "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "",
        destructive:
          "text-destructive data-[highlighted]:bg-destructive data-[highlighted]:text-destructive-foreground",
      },
      inset: {
        true: "pl-8",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      inset: false,
    },
  },
);

/** Raíz del menú desplegable. No renderiza nodo: el teclado y el foco son de Radix. */
export function DropdownMenu(props: ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root {...props} />;
}

/** Trigger del menú: abre con `Enter`, con `Space`, con `ArrowDown` o con el puntero. */
export function DropdownMenuTrigger({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      className={className}
      {...props}
    />
  );
}

/** Portal del contenido. No renderiza nodo por sí mismo. */
export function DropdownMenuPortal(props: ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return <DropdownMenuPrimitive.Portal {...props} />;
}

/** Contenido del menú, en portal sobre la capa `--z-dropdown` (1000). */
export function DropdownMenuContent({
  className,
  side = "bottom",
  align = "start",
  sideOffset = 4,
  collisionPadding = 8,
  loop = true,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        loop={loop}
        className={cx(CONTENT_CLASSES, className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

/** Grupo de ítems del menú. */
export function DropdownMenuGroup({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" className={className} {...props} />
  );
}

/** Ítem de acción del menú. */
export function DropdownMenuItem({
  className,
  variant = "default",
  inset = false,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  variant?: "default" | "destructive";
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      data-inset={inset}
      className={cx(itemVariants({ variant, inset }), className)}
      {...props}
    />
  );
}

/** Ítem con casilla: Radix escribe `aria-checked`. */
export function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  onSelect,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      checked={checked}
      className={cx(itemVariants({ inset: true }), className)}
      {...props}
      onSelect={(event) => {
        onSelect?.(event);
        // Marcar una casilla no cierra el menú: el foco sigue en la lista.
        event.preventDefault();
      }}
    >
      <span
        className="absolute left-2 flex size-3.5 items-center justify-center"
        data-slot="dropdown-menu-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <Check aria-hidden="true" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

/** Grupo de opciones excluyentes: una sola queda con `aria-checked="true"`. */
export function DropdownMenuRadioGroup({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      className={className}
      {...props}
    />
  );
}

/** Opción de un radiogrupo del menú. */
export function DropdownMenuRadioItem({
  className,
  children,
  onSelect,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cx(itemVariants({ inset: true }), className)}
      {...props}
      onSelect={(event) => {
        onSelect?.(event);
        // Elegir una opción del radiogrupo tampoco cierra el menú.
        event.preventDefault();
      }}
    >
      <span
        className="absolute left-2 flex size-3.5 items-center justify-center"
        data-slot="dropdown-menu-item-indicator"
      >
        <DropdownMenuPrimitive.ItemIndicator>
          <Circle className="size-2 fill-current" aria-hidden="true" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

/** Etiqueta de grupo: usa `--muted-foreground` y no recibe foco. */
export function DropdownMenuLabel({
  className,
  inset = false,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Label> & { inset?: boolean }) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cx(
        "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
        inset ? "pl-8" : undefined,
        className,
      )}
      {...props}
    />
  );
}

/** Separador entre grupos del menú. */
export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cx("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

/** Atajo de teclado que se muestra a la derecha del ítem. */
export function DropdownMenuShortcut({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cx("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      {...props}
    />
  );
}

/** Submenú. No renderiza nodo: `DropdownMenuSubTrigger` y `DropdownMenuSubContent` sí. */
export function DropdownMenuSub(props: ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub {...props} />;
}

/** Trigger del submenú: `ArrowRight` lo abre y `ArrowLeft` lo cierra. */
export function DropdownMenuSubTrigger({
  className,
  inset = false,
  children,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & { inset?: boolean }) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cx(
        itemVariants({ inset }),
        "data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ml-auto" aria-hidden="true" />
    </DropdownMenuPrimitive.SubTrigger>
  );
}

/** Contenido del submenú, en portal sobre la misma capa que el menú. */
export function DropdownMenuSubContent({
  className,
  loop = true,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.SubContent
        data-slot="dropdown-menu-sub-content"
        loop={loop}
        className={cx(CONTENT_CLASSES, className)}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}
