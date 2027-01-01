import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "./button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";

const STORY_LAYOUT: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  alignItems: "center",
  justifyContent: "center",
  padding: "2rem",
};

const FILA: CSSProperties = { display: "flex", gap: "0.75rem", alignItems: "center" };

type HoverCardStoryArgs = {
  defaultOpen: boolean;
  side: "top" | "right" | "bottom" | "left";
  align: "start" | "center" | "end";
  sideOffset: number;
  collisionPadding: number;
  openDelay: number;
  closeDelay: number;
};

const TEXTO_SOCIA =
  "Coordina el cronometraje de la reunión del primer jueves y avisa cuando el discurso pasa de los siete minutos.";

function Tarjeta({ args, children }: { args: HoverCardStoryArgs; children?: ReactNode }) {
  const { defaultOpen, side, align, sideOffset, collisionPadding, openDelay, closeDelay } = args;

  return (
    <div style={STORY_LAYOUT}>
      {children}
      <div style={FILA}>
        <HoverCard
          key={`${defaultOpen}-${openDelay}-${closeDelay}`}
          defaultOpen={defaultOpen}
          openDelay={openDelay}
          closeDelay={closeDelay}
        >
          <HoverCardTrigger asChild>
            <a href="#socia-del-mes" className="underline underline-offset-4">
              Socia del mes
            </a>
          </HoverCardTrigger>
          <HoverCardContent
            side={side}
            align={align}
            sideOffset={sideOffset}
            collisionPadding={collisionPadding}
          >
            <p className="font-semibold text-popover-foreground">Socia del mes</p>
            <p className="mt-1">{TEXTO_SOCIA}</p>
          </HoverCardContent>
        </HoverCard>
        <Button variant="tertiary">Siguiente parada</Button>
      </div>
    </div>
  );
}

/**
 * `HoverCard` sobre `@radix-ui/react-hover-card` (M5-06): vista previa con
 * título y varias líneas que se abre por hover o por foco con los retardos de
 * Radix (`openDelay` 700 ms y `closeDelay` 300 ms). El contenido no lleva
 * controles enfocables y nunca es la única vía de información: el texto que
 * muestra ya está en la página. Para contenido con botones o enlaces va
 * `Popover`.
 */
const meta = {
  title: "Overlays/HoverCard",
  component: HoverCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Vista previa sobre @radix-ui/react-hover-card: abre por hover o por foco de teclado, con openDelay 700 ms y closeDelay 300 ms por defecto, y cierra con Escape, con la salida del puntero o al salir el foco. El contenido no puede llevar controles enfocables ni ser la única vía de información: repite texto que ya está en la página, y si hace falta un botón el patrón es Popover. El anclaje lo resuelve Radix sobre floating-ui con side (top, right, bottom, left), align (start, center, end), sideOffset (4 por defecto) y collisionPadding (8 por defecto). La superficie usa --popover, --popover-foreground, --border, --radius-lg, --shadow-tooltip, --muted-foreground y la capa --z-overlay (1030); el ancho por defecto es w-64. Las transiciones duran --duration-fast con --ease-out y se cancelan con prefers-reduced-motion.",
      },
    },
  },
  argTypes: {
    defaultOpen: {
      control: "boolean",
      description:
        "Abre la tarjeta al montar la story; después de montada, el estado lo maneja Radix con el trigger.",
    },
    side: {
      control: "select",
      options: ["top", "right", "bottom", "left"],
      description:
        "Lado del trigger al que se ancla el contenido y que Radix escribe en data-side.",
    },
    align: {
      control: "select",
      options: ["start", "center", "end"],
      description: "Alineación del contenido respecto del trigger; por defecto center.",
    },
    sideOffset: {
      control: "number",
      description: "Separación en píxeles entre el trigger y el contenido; por defecto 4.",
    },
    collisionPadding: {
      control: "number",
      description:
        "Margen mínimo en píxeles contra los bordes del viewport antes de correr el contenido; por defecto 8.",
    },
    openDelay: {
      control: "number",
      description: "Milisegundos que tarda en abrirse tras el hover o el foco; por defecto 700.",
    },
    closeDelay: {
      control: "number",
      description: "Milisegundos que tarda en cerrarse tras salir; por defecto 300.",
    },
  },
  args: {
    defaultOpen: false,
    side: "bottom",
    align: "center",
    sideOffset: 4,
    collisionPadding: 8,
    openDelay: 700,
    closeDelay: 300,
  },
  render: (args) => <Tarjeta args={args} />,
} satisfies Meta<HoverCardStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ConTextoDuplicado: Story = {
  render: (args) => (
    <Tarjeta args={args}>
      <p className="text-muted-foreground max-w-md text-sm">{TEXTO_SOCIA}</p>
    </Tarjeta>
  ),
};

export const LadoDerecho: Story = {
  args: {
    side: "right",
  },
};
