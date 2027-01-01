"use client";

import { X } from "lucide-react";
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  type ReactNode,
  useContext,
} from "react";
import { Drawer as DrawerPrimitive } from "vaul";

function cx(base: string, className?: string): string {
  return className ? `${base} ${className}` : base;
}

/**
 * Telón `--brand-scrim` en la capa `--z-sheet` (1040): queda por debajo de los
 * modales (`--z-modal`, 1050) y por encima de `--z-overlay` (1030).
 */
const OVERLAY_CLASSES = [
  "fixed inset-0 z-[var(--z-sheet)] bg-[var(--brand-scrim)]",
  "motion-reduce:!animate-none motion-reduce:!transition-none",
].join(" ");

/**
 * Panel inferior: superficie `--popover` sobre `--popover-foreground`, borde
 * `--border`, sombra `--shadow-shell` y esquinas superiores `--radius-xl`, en
 * la capa `--z-sheet` (1040). Sin snap points se ancla con `bottom-0` y el alto
 * lo pone el contenido hasta `max-h-[85dvh]`. Con snap points se ancla con
 * `top-0` y el alto es `calc(100dvh - var(--snap-point-height))`: vaul escribe
 * esa variable y baja el panel con `translate3d`, así el borde inferior queda a
 * ras del viewport y la caja mide exactamente el punto activo.
 */
const CONTENT_CLASSES = [
  "fixed inset-x-0 z-[var(--z-sheet)] flex flex-col gap-4 overflow-y-auto p-6",
  "rounded-t-[var(--radius-xl)] border border-border",
  "bg-popover text-popover-foreground shadow-[var(--shadow-shell)]",
  "motion-reduce:!animate-none motion-reduce:!transition-none",
].join(" ");

/**
 * Asa de arrastre: siempre `--border`, con las utilidades en `!` porque vaul
 * inyecta su propio `[data-vaul-handle]` con un fondo y un tamaño fijos.
 */
const HANDLE_CLASSES = "!mx-auto !my-2 !h-1.5 !w-12 !rounded-full !bg-border";

/**
 * Botón de cierre: icono `X` con el texto `Cerrar` sólo para lectores de
 * pantalla. Lleva `data-vaul-no-drag` para que arrastrarlo no mueva el panel.
 */
const CLOSE_BUTTON_CLASSES = [
  "absolute top-4 right-4 inline-flex size-8 items-center justify-center rounded-sm",
  "text-muted-foreground transition-colors hover:text-foreground",
].join(" ");

type SnapPoint = string | number;

interface SnapContextValue {
  snapPoints?: SnapPoint[];
  activeSnapPoint?: SnapPoint | null;
}

const SnapContext = createContext<SnapContextValue>({});

type VaulRootProps = ComponentProps<typeof DrawerPrimitive.Root>;

/**
 * Las props de `Root` de vaul son una unión discriminada por `snapPoints`: acá
 * se declara `snapPoints` como opcional y se arma el objeto antes de pasarlo.
 */
export type DrawerProps = Omit<VaulRootProps, "snapPoints"> & {
  snapPoints?: SnapPoint[];
};

/**
 * `snapPoints`, `activeSnapPoint` y `setActiveSnapPoint` viajan al `Root` de
 * vaul y, además, al contexto que lee `DrawerContent` para escribir
 * `data-snap-point` y el alto del panel. `autoFocus` queda en `true` por
 * defecto: al abrir, el foco entra al contenido en vez de quedar en el trigger.
 */
export function Drawer({
  snapPoints,
  activeSnapPoint,
  setActiveSnapPoint,
  autoFocus = true,
  children,
  ...props
}: DrawerProps) {
  const raiz = {
    activeSnapPoint,
    setActiveSnapPoint,
    autoFocus,
    ...props,
    ...(snapPoints ? { snapPoints } : {}),
  } as VaulRootProps;

  return (
    <SnapContext.Provider value={{ snapPoints, activeSnapPoint }}>
      <DrawerPrimitive.Root {...raiz}>{children}</DrawerPrimitive.Root>
    </SnapContext.Provider>
  );
}

export function DrawerTrigger({
  className,
  ...props
}: ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" className={className} {...props} />;
}

export function DrawerPortal(props: ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal {...props} />;
}

export function DrawerOverlay({
  className,
  ...props
}: ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cx(OVERLAY_CLASSES, className)}
      {...props}
    />
  );
}

export function DrawerClose({ className, ...props }: ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" className={className} {...props} />;
}

export function DrawerHandle({
  className,
  ...props
}: ComponentProps<typeof DrawerPrimitive.Handle>) {
  return (
    <DrawerPrimitive.Handle
      data-slot="drawer-handle"
      className={cx(HANDLE_CLASSES, className)}
      {...props}
    />
  );
}

export interface DrawerContentProps extends ComponentProps<typeof DrawerPrimitive.Content> {
  /** Puntos de apoyo; si no están en `Drawer`, se leen de acá. */
  snapPoints?: SnapPoint[];
  /** Punto activo; escribe `data-snap-point` y fija el alto del panel. */
  activeSnapPoint?: SnapPoint | null;
  /** Cambia el punto activo cuando se arrastra entre puntos. */
  setActiveSnapPoint?: (snapPoint: SnapPoint | null) => void;
  /** Dibuja el asa de arrastre arriba del panel; por defecto `true`. */
  showHandle?: boolean;
}

/**
 * El alto del panel sale del punto activo: un número es una fracción del
 * viewport (`0.5` → `50dvh`) y un texto es un alto en px (`"320px"`). Así el
 * bounding box mide lo que dice el punto y su borde inferior queda a ras.
 */
function snapHeightStyle(snapPoint: SnapPoint | null | undefined): CSSProperties | undefined {
  if (snapPoint == null) {
    return undefined;
  }
  return { height: typeof snapPoint === "number" ? `${snapPoint * 100}dvh` : snapPoint };
}

/**
 * `role="dialog"`, `aria-labelledby` y `aria-describedby` los escribe Radix a
 * través de vaul; `aria-modal` no lo emite ninguno de los dos, así que se fija
 * acá en `true` antes del spread de props para que se pueda sobreescribir.
 */
export function DrawerContent({
  className,
  children,
  snapPoints,
  activeSnapPoint,
  showHandle = true,
  style,
  ...props
}: DrawerContentProps) {
  const contexto = useContext(SnapContext);
  const puntos = snapPoints ?? contexto.snapPoints;
  const activo = activeSnapPoint !== undefined ? activeSnapPoint : contexto.activeSnapPoint;
  const puntosEnLaRaiz = (contexto.snapPoints?.length ?? 0) > 0;
  const conPuntos = (puntos?.length ?? 0) > 0;
  // Con snap points en la raíz, vaul escribe `--snap-point-height` y baja el
  // panel con `translate3d(0, esa variable, 0)`: el alto se descuenta de 100dvh
  // para que la caja mida el punto activo y el borde inferior quede a ras.
  const alto: CSSProperties | undefined = puntosEnLaRaiz
    ? { height: "calc(100dvh - var(--snap-point-height, 0px))" }
    : conPuntos
      ? snapHeightStyle(activo)
      : undefined;
  const anclaje = conPuntos ? "top-0" : "bottom-0 max-h-[85dvh]";

  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        data-snap-point={activo != null ? String(activo) : undefined}
        aria-modal="true"
        className={cx(CONTENT_CLASSES, cx(anclaje, className))}
        style={{ ...alto, ...style }}
        {...props}
      >
        {showHandle ? <DrawerHandle /> : null}
        <DrawerClose data-vaul-no-drag className={CLOSE_BUTTON_CLASSES}>
          <X aria-hidden="true" className="size-4" />
          <span className="sr-only">Cerrar</span>
        </DrawerClose>
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  );
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      data-vaul-no-drag
      className={cx("flex flex-col gap-1.5 pr-10", className)}
      {...props}
    />
  );
}

export function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      data-vaul-no-drag
      className={cx("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

export interface DrawerTitleProps
  extends Omit<ComponentProps<typeof DrawerPrimitive.Title>, "children"> {
  /** El título es la única fuente del nombre accesible: no se puede omitir. */
  children: ReactNode;
}

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cx("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

export function DrawerDescription({
  className,
  ...props
}: ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cx("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}
