import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Copy } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

const STORY_LAYOUT: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  alignItems: "center",
  justifyContent: "center",
  padding: "2rem",
};

const FILA: CSSProperties = { display: "flex", gap: "0.75rem", alignItems: "center" };

type TooltipStoryArgs = {
  defaultOpen: boolean;
  side: "top" | "right" | "bottom" | "left";
  align: "start" | "center" | "end";
  sideOffset: number;
  collisionPadding: number;
  delayDuration: number;
  skipDelayDuration: number;
};

function Ayuda({ args, children }: { args: TooltipStoryArgs; children?: ReactNode }) {
  const {
    defaultOpen,
    side,
    align,
    sideOffset,
    collisionPadding,
    delayDuration,
    skipDelayDuration,
  } = args;

  return (
    <div style={STORY_LAYOUT}>
      {children}
      <div style={FILA}>
        <TooltipProvider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration}>
          <Tooltip
            key={`${defaultOpen}-${delayDuration}-${skipDelayDuration}`}
            defaultOpen={defaultOpen}
          >
            <TooltipTrigger asChild>
              <Button variant="secondary">Copiar enlace</Button>
            </TooltipTrigger>
            <TooltipContent
              side={side}
              align={align}
              sideOffset={sideOffset}
              collisionPadding={collisionPadding}
            >
              Copia la dirección de esta reunión
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        <Button variant="tertiary">Siguiente parada</Button>
      </div>
    </div>
  );
}

/**
 * `Tooltip` sobre `@radix-ui/react-tooltip` (M5-07): ayuda breve que describe
 * un control sin reemplazar su nombre accesible. Radix enlaza trigger y
 * contenido por `aria-describedby` y le pone `role="tooltip"` al contenido; el
 * componente no escribe ninguno de los dos. Se abre con el puntero tras
 * `delayDuration` (700 ms por defecto) y en el acto con el foco de teclado, y
 * cierra con `Escape`, con la salida del puntero o al salir el foco. No admite
 * controles adentro: si hace falta un botón o un enlace va `Popover`.
 */
const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Ayuda breve sobre @radix-ui/react-tooltip: describe y no nombra, así que el trigger conserva su nombre accesible propio y el tooltip solo agrega la descripción por aria-describedby, con role=tooltip en el contenido escrito por Radix. Se abre con el foco de teclado en el acto y con el puntero tras delayDuration (700 ms por defecto, con skipDelayDuration 300 ms para saltar la espera entre triggers), y se cierra con Escape, con la salida del puntero o al salir el foco. El contenido no lleva controles enfocables y no se usa para texto que no esté también en la página o en el nombre accesible del trigger. El anclaje lo resuelve Radix con side (top, right, bottom, left), align (start, center, end), sideOffset (4 por defecto) y collisionPadding (8 por defecto). La superficie usa --popover, --popover-foreground, --border, --radius-md, --text-sm, --shadow-tooltip y la capa --z-overlay (1030), con las transiciones a --duration-fast y --ease-out canceladas con prefers-reduced-motion. Requiere un TooltipProvider que envuelva a los Tooltip.",
      },
    },
  },
  argTypes: {
    defaultOpen: {
      control: "boolean",
      description:
        "Abre el tooltip al montar la story; después de montado, el estado lo maneja Radix con el trigger.",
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
    delayDuration: {
      control: "number",
      description:
        "Milisegundos que espera el puntero antes de abrir; por defecto 700. El foco de teclado abre en el acto.",
    },
    skipDelayDuration: {
      control: "number",
      description:
        "Milisegundos durante los cuales el tooltip se abre sin espera después de cerrarse otro; por defecto 300.",
    },
  },
  args: {
    defaultOpen: false,
    side: "top",
    align: "center",
    sideOffset: 4,
    collisionPadding: 8,
    delayDuration: 700,
    skipDelayDuration: 300,
  },
  render: (args) => <Ayuda args={args} />,
} satisfies Meta<TooltipStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DelayCero: Story = {
  args: {
    delayDuration: 0,
  },
};

export const ConEtiquetaDeIcono: Story = {
  render: (args) => {
    const {
      defaultOpen,
      side,
      align,
      sideOffset,
      collisionPadding,
      delayDuration,
      skipDelayDuration,
    } = args;

    return (
      <div style={STORY_LAYOUT}>
        <div style={FILA}>
          <TooltipProvider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration}>
            <Tooltip
              key={`${defaultOpen}-${delayDuration}-${skipDelayDuration}`}
              defaultOpen={defaultOpen}
            >
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Copiar enlace">
                  <Copy aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent
                side={side}
                align={align}
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
              >
                Copia la dirección de esta reunión
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button variant="tertiary">Siguiente parada</Button>
        </div>
      </div>
    );
  },
};
