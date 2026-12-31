import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { Button } from "./button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  type SheetSide,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

const STORY_LAYOUT = { display: "flex", gap: "0.75rem", alignItems: "center" };

type SheetStoryArgs = {
  open: boolean;
  side: SheetSide;
  showCloseButton: boolean;
  title: string;
  description: string;
};

/**
 * `key` sobre el `Sheet` reinicia el estado de Radix cuando cambian los
 * controles, y el botón "Siguiente parada" da al `Tab` posterior al cierre una
 * parada real donde caer: el panel no deja trampa de foco.
 */
function SheetDemo({ args, children }: { args: SheetStoryArgs; children?: ReactNode }) {
  const { open, side, showCloseButton, title, description } = args;

  return (
    <div style={STORY_LAYOUT}>
      <Sheet key={`${open}-${side}-${showCloseButton}`} defaultOpen={open}>
        <SheetTrigger asChild>
          <Button>Abrir panel</Button>
        </SheetTrigger>
        <SheetContent side={side} showCloseButton={showCloseButton}>
          <SheetHeader>
            <SheetTitle>{title}</SheetTitle>
            <SheetDescription>{description}</SheetDescription>
          </SheetHeader>
          {children}
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Descartar</Button>
            </SheetClose>
            <Button>Aplicar</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

const FILTROS = [
  "Socios y socias con membresía vigente",
  "Socios y socias en período de prueba",
  "Invitados con reserva confirmada",
];

const NAVEGACION = [
  { href: "#inicio", label: "Inicio" },
  { href: "#el-club", label: "El club" },
  { href: "#reuniones", label: "Reuniones" },
  { href: "#biblioteca", label: "Biblioteca" },
  { href: "#contacto", label: "Contacto" },
];

/**
 * `Sheet` sobre `@radix-ui/react-dialog` (M5-03). Panel anclado a un borde con
 * la misma base de `dialog`, pero en la capa `--z-sheet` (1040) delante de los
 * overlays y detrás de los modales: `--z-modal` (1050). Se usa para listas de
 * filtros y navegación lateral; si el panel necesita arrastrar, snap points o
 * gesto táctil, ese es `drawer` (M5-04).
 */
const meta = {
  title: "Overlays/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Panel lateral sobre @radix-ui/react-dialog. Acepta cuatro lados: en right y left ocupa el alto completo con w-3/4 sm:max-w-sm; en top y bottom ocupa el ancho completo con max-h-[80vh]. Radix escribe role=dialog, aria-labelledby desde el título y aria-describedby desde la descripción; aria-modal lo escribe el componente. El telón usa --brand-scrim y el panel --popover, --popover-foreground, borde --border y sombra --shadow-shell. Overlay y panel comparten --z-sheet (1040), por debajo de --z-modal (1050) y por encima de --z-overlay (1030): un global que aparece encima del sheet lo tapa, y un diálogo modal abierto queda delante. Para un panel que se arrastra o tiene snap points, usá drawer en lugar de sheet. Los botones de cierre llevan icono X con el texto Cerrar sólo para lectores de pantalla y el anillo --ring, salvo con showCloseButton=false.",
      },
    },
  },
  argTypes: {
    open: {
      control: "boolean",
      description:
        "Abre el panel al montar la story; después de montado, el estado lo maneja Radix y el trigger.",
    },
    side: {
      control: "select",
      options: ["top", "right", "bottom", "left"],
      description: "Lado al que se ancla el panel y lo escribe en data-side; por defecto right.",
    },
    showCloseButton: {
      control: "boolean",
      description:
        "Dibuja el botón de cierre con icono X y texto accesible Cerrar en la esquina del panel; por defecto true.",
    },
    title: {
      control: "text",
      description:
        "Texto de SheetTitle: es la única fuente del nombre accesible que Radix escribe en aria-labelledby.",
    },
    description: {
      control: "text",
      description: "Texto de SheetDescription, que Radix enlaza en aria-describedby.",
    },
  },
  args: {
    open: false,
    side: "right",
    showCloseButton: true,
    title: "Filtros del directorio",
    description: "Elegí qué socios y socias querés ver en la lista del club.",
  },
  render: (args) => (
    <SheetDemo args={args}>
      <ul className="list-disc pl-5 text-sm text-muted-foreground">
        {FILTROS.map((filtro) => (
          <li key={filtro}>{filtro}</li>
        ))}
      </ul>
    </SheetDemo>
  ),
} satisfies Meta<SheetStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Derecha: Story = {};

export const Izquierda: Story = {
  args: {
    side: "left",
    title: "Historial de evaluaciones",
    description: "Las últimas cinco participaciones con su evaluador asignado.",
  },
};

export const Inferior: Story = {
  args: {
    side: "bottom",
    title: "Elegí una mesa",
    description: "La mesa define el orden de la reunión y la sala donde se sentás.",
  },
};

export const Navegacion: Story = {
  args: {
    side: "left",
    title: "Navegación del sitio",
    description: "El menú del club para pantallas angostas.",
  },
  render: (args) => (
    <SheetDemo args={args}>
      <nav aria-label="Secciones del sitio" className="flex flex-col gap-2 text-sm">
        {NAVEGACION.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-primary underline-offset-4 hover:underline"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </SheetDemo>
  ),
};
