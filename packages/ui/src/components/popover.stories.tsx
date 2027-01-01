import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties } from "react";
import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./popover";

// El trigger va centrado: con `side="left"` o `side="right"` hay lugar de
// sobra a ambos lados y floating-ui no tiene que invertir el lado.
const STORY_LAYOUT: CSSProperties = {
  display: "flex",
  gap: "0.75rem",
  alignItems: "center",
  justifyContent: "center",
};

const BORDE_LAYOUT: CSSProperties = {
  position: "fixed",
  right: "0.5rem",
  bottom: "0.5rem",
  display: "flex",
  gap: "0.75rem",
};

type PopoverStoryArgs = {
  defaultOpen: boolean;
  side: "top" | "right" | "bottom" | "left";
  align: "start" | "center" | "end";
  sideOffset: number;
  alignOffset: number;
  collisionPadding: number;
};

/**
 * `key` sobre el `Popover` reinicia el estado de Radix cuando cambian los
 * controles, y el botón "Siguiente parada" da al `Tab` posterior al cierre una
 * parada real donde caer: el popover no deja trampa de foco.
 */
function PopoverDemo({ args }: { args: PopoverStoryArgs }) {
  const { defaultOpen, side, align, sideOffset, alignOffset, collisionPadding } = args;

  return (
    <div style={STORY_LAYOUT}>
      <Popover
        key={`${defaultOpen}-${side}-${align}-${sideOffset}-${alignOffset}-${collisionPadding}`}
        defaultOpen={defaultOpen}
      >
        <PopoverTrigger asChild>
          <Button>Abrir filtros</Button>
        </PopoverTrigger>
        <PopoverContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
        >
          <p className="text-sm">
            El popover contiene controles y se abre con click o con el teclado.
          </p>
          <PopoverClose asChild>
            <Button variant="outline">Descartar</Button>
          </PopoverClose>
        </PopoverContent>
      </Popover>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

function FormularioDemo({ args }: { args: PopoverStoryArgs }) {
  const { defaultOpen, side, align, sideOffset, alignOffset, collisionPadding } = args;

  return (
    <div style={STORY_LAYOUT}>
      <Popover
        key={`form-${defaultOpen}-${side}-${align}-${sideOffset}-${alignOffset}-${collisionPadding}`}
        defaultOpen={defaultOpen}
      >
        <PopoverTrigger asChild>
          <Button>Abrir filtros</Button>
        </PopoverTrigger>
        <PopoverContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
        >
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="popover-socio">Socio o socia</Label>
              <Input id="popover-socio" placeholder="Nombre y apellido" />
            </div>
            <PopoverClose asChild>
              <Button variant="outline">Descartar</Button>
            </PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

function BordeDemo({ args }: { args: PopoverStoryArgs }) {
  const { defaultOpen, side, align, sideOffset, alignOffset, collisionPadding } = args;

  return (
    <div style={BORDE_LAYOUT}>
      <Popover
        key={`borde-${defaultOpen}-${side}-${align}-${sideOffset}-${alignOffset}-${collisionPadding}`}
        defaultOpen={defaultOpen}
      >
        <PopoverTrigger asChild>
          <Button>Abrir filtros</Button>
        </PopoverTrigger>
        <PopoverContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
        >
          <p className="text-sm">
            El trigger está pegado al borde: el contenido se corre para entrar en el viewport.
          </p>
          <PopoverClose asChild>
            <Button variant="outline">Descartar</Button>
          </PopoverClose>
        </PopoverContent>
      </Popover>
    </div>
  );
}

/**
 * `Popover` sobre `@radix-ui/react-popover` (M5-05). El anclaje lo resuelve
 * Radix con `@floating-ui` a partir de `side`, `align`, `sideOffset`,
 * `alignOffset` y `collisionPadding`; el componente no calcula coordenadas.
 * Se descarta con `Escape`, con un click afuera o con `PopoverClose`, y el foco
 * vuelve al trigger.
 */
const meta = {
  title: "Overlays/Popover",
  component: Popover,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Superficie flotante sobre @radix-ui/react-popover para controles: se abre con click o con el teclado y se cierra con Escape, con un click afuera o con PopoverClose. El anclaje lo resuelve Radix sobre floating-ui con side (top, right, bottom, left), align (start, center, end), sideOffset (4 por defecto), alignOffset, collisionPadding (8 por defecto) y sticky en always: el contenido no se despega del trigger aunque tenga que correrse para entrar en el viewport. La superficie usa --popover con --popover-foreground, borde --border, --radius-lg, --shadow-list-hover y la capa --z-dropdown (1000); el ancho por defecto es w-72 y se sobrescribe con className. Popover no lleva título interno, así que el componente enlaza el contenido con el trigger por aria-labelledby. No es tooltip ni hover-card: el popover contiene controles y no abre por hover. La entrada y la salida duran --duration-fast con --ease-out y se cancelan con prefers-reduced-motion.",
      },
    },
  },
  argTypes: {
    defaultOpen: {
      control: "boolean",
      description:
        "Abre el popover al montar la story; después de montado, el estado lo maneja Radix y el trigger.",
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
    alignOffset: {
      control: "number",
      description: "Corrimiento en píxeles sobre el eje de align; por defecto 0.",
    },
    collisionPadding: {
      control: "number",
      description:
        "Margen mínimo en píxeles contra los bordes del viewport antes de correr el contenido; por defecto 8.",
    },
  },
  args: {
    defaultOpen: false,
    side: "bottom",
    align: "center",
    sideOffset: 4,
    alignOffset: 0,
    collisionPadding: 8,
  },
  render: (args) => <PopoverDemo args={args} />,
} satisfies Meta<PopoverStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AlineadoAlFinal: Story = {
  args: {
    align: "end",
  },
};

export const CercaDelBorde: Story = {
  args: {
    defaultOpen: true,
  },
  render: (args) => <BordeDemo args={args} />,
};

export const ConFormulario: Story = {
  render: (args) => <FormularioDemo args={args} />,
};
