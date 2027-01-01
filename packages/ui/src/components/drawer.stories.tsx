import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { Button } from "./button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";
import { Input } from "./input";
import { Label } from "./label";

const STORY_LAYOUT = { display: "flex", gap: "0.75rem", alignItems: "center" };

type DrawerStoryArgs = {
  open: boolean;
  title: string;
  description: string;
  snapPoints: (string | number)[];
  activeSnapPoint: number;
  showHandle: boolean;
};

/**
 * `key` sobre el `Drawer` reinicia el estado de vaul cuando cambian los
 * controles, y el botón "Siguiente parada" da al `Tab` posterior al cierre una
 * parada real donde caer: el cajón no deja trampa de foco.
 */
function DrawerDemo({ args, children }: { args: DrawerStoryArgs; children?: ReactNode }) {
  const { open, title, description, snapPoints, activeSnapPoint, showHandle } = args;
  const conSnap = snapPoints.length > 0;

  return (
    <div style={STORY_LAYOUT}>
      <Drawer
        key={`${open}-${conSnap ? activeSnapPoint : "auto"}-${showHandle}`}
        defaultOpen={open}
        snapPoints={conSnap ? snapPoints : undefined}
        activeSnapPoint={conSnap ? activeSnapPoint : undefined}
      >
        <DrawerTrigger asChild>
          <Button>Abrir cajón</Button>
        </DrawerTrigger>
        <DrawerContent showHandle={showHandle}>
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            <DrawerDescription>{description}</DrawerDescription>
          </DrawerHeader>
          {children}
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline" data-vaul-no-drag>
                Descartar
              </Button>
            </DrawerClose>
            <Button data-vaul-no-drag>Guardar filtros</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

const FILTROS = [
  "Socios y socias con membresía vigente",
  "Socios y socias en período de prueba",
  "Invitados con reserva confirmada",
];

/**
 * `Drawer` sobre `vaul` (M5-04). Cajón inferior con arrastre y snap points; el
 * primitivo de diálogo es el mismo de Radix que usa `dialog`, en la capa
 * `--z-sheet` (1040). El arrastre es una comodidad: el cierre garantizado es el
 * botón `Cerrar` con icono X, el `Escape` y el toque en el telón, así que el
 * cajón sirve igual con teclado y con lector de pantalla.
 */
const meta = {
  title: "Overlays/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Cajón inferior sobre vaul, que envuelve el primitivo Dialog de Radix. Acepta snapPoints y activeSnapPoint: el alto del panel sale del punto activo (0.5 es la mitad del viewport) y el borde inferior queda a ras; sin snap points el alto lo pone el contenido hasta max-h-[85dvh]. Superficie --popover con --popover-foreground, esquinas superiores --radius-xl, borde --border, sombra --shadow-shell, telón --brand-scrim, asa con --border y capa --z-sheet (1040). El arrastre es una comodidad: el cierre garantizado es el botón Cerrar con icono X y texto Cerrar sólo para lectores de pantalla, la tecla Escape y el toque en el telón; el botón siempre está presente aunque el gesto no funcione. Los controles internos llevan data-vaul-no-drag para que arrastrarlos no mueva el panel. Escape cierra y devuelve el foco al trigger, y con prefers-reduced-motion se cancelan las animaciones que inyecta vaul.",
      },
    },
  },
  argTypes: {
    open: {
      control: "boolean",
      description:
        "Abre el cajón al montar la story; después de montado, el estado lo maneja vaul y el trigger.",
    },
    title: {
      control: "text",
      description:
        "Texto de DrawerTitle: es la única fuente del nombre accesible que Radix escribe en aria-labelledby.",
    },
    description: {
      control: "text",
      description: "Texto de DrawerDescription, que Radix enlaza en aria-describedby.",
    },
    snapPoints: {
      control: "object",
      description:
        "Puntos de apoyo como fracción del viewport (0.5) o como alto en px ('320px'); vacío deja el alto en manos del contenido.",
    },
    activeSnapPoint: {
      control: { type: "range", min: 0.3, max: 1, step: 0.1 },
      description:
        "Punto activo del cajón: escribe data-snap-point y fija el alto del panel; debe ser uno de los snapPoints.",
    },
    showHandle: {
      control: "boolean",
      description: "Dibuja el asa de arrastre arriba del panel; por defecto true.",
    },
  },
  args: {
    open: false,
    title: "Filtros del directorio",
    description: "Elegí qué socios y socias querés ver en la lista del club.",
    snapPoints: [],
    activeSnapPoint: 0.5,
    showHandle: true,
  },
  render: (args) => (
    <DrawerDemo args={args}>
      <ul className="list-disc pl-5 text-sm text-muted-foreground">
        {FILTROS.map((filtro) => (
          <li key={filtro}>{filtro}</li>
        ))}
      </ul>
    </DrawerDemo>
  ),
} satisfies Meta<DrawerStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SnapMedio: Story = {
  args: {
    snapPoints: [0.5, 1],
    activeSnapPoint: 0.5,
  },
};

export const Largo: Story = {
  args: {
    snapPoints: [0.9, 1],
    activeSnapPoint: 0.9,
    title: "Historial de evaluaciones",
    description: "Las últimas cinco participaciones con su evaluador asignado.",
  },
};

export const ConFormulario: Story = {
  args: {
    title: "Nueva evaluación",
    description: "Completá los datos de la participación antes de guardarla.",
    showHandle: false,
  },
  render: (args) => (
    <DrawerDemo args={args}>
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="drawer-participante">Participante</Label>
          <Input
            id="drawer-participante"
            name="participante"
            placeholder="Nombre y apellido"
            data-vaul-no-drag
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="drawer-rol">Rol en la reunión</Label>
          <Input
            id="drawer-rol"
            name="rol"
            placeholder="Evaluador, cronometrista, invitado"
            data-vaul-no-drag
          />
        </div>
      </form>
    </DrawerDemo>
  ),
};
