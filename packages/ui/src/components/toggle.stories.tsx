import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bold } from "lucide-react";
import { Button } from "./button";
import { Toggle } from "./toggle";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "flex", gap: "0.75rem", alignItems: "center" };

type ToggleStoryArgs = {
  children: string;
  variant: "default" | "outline";
  size: "sm" | "default" | "lg";
  pressed: boolean;
  disabled: boolean;
  "aria-label"?: string;
};

/**
 * The `pressed` control seeds `defaultPressed`: Radix owns the state (the
 * issue excludes an uncontrolled state of our own), so the demo stays
 * interactive and the trailing "Aplicar" button gives Tab a next stop.
 */
function ToggleDemo(args: ToggleStoryArgs) {
  const { pressed, ...toggle } = args;

  return (
    <div style={STORY_LAYOUT}>
      <Toggle key={JSON.stringify([toggle, pressed])} {...toggle} defaultPressed={pressed}>
        Destacar
      </Toggle>
      <Button variant="tertiary">Aplicar</Button>
    </div>
  );
}

const meta = {
  title: "Forms/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'Botón con estado pulsado, no un control de formulario: se diferencia de Switch en que no lleva etiqueta al lado ni forma parte de un formulario. Radix escribe aria-pressed, data-state (on u off) y data-disabled; el componente sólo aporta las clases de tokens y data-slot="toggle". Con texto visible los iconos de lucide-react van con aria-hidden="true"; un toggle sólo con icono necesita aria-label, y el tipo lo exige. La altura mínima es 44 px en los tres tamaños.',
      },
    },
  },
  argTypes: {
    children: {
      control: "text",
      description: "Texto visible del botón; sin texto, el toggle necesita aria-label.",
    },
    variant: {
      control: "select",
      options: ["default", "outline"],
      description: "Apariencia: texto plano sobre el fondo o con borde de entrada.",
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
      description:
        "Tamaño: cambia el padding horizontal y la escala del texto, no la altura táctil.",
    },
    pressed: {
      control: "boolean",
      description: "Estado inicial pulsado (defaultPressed); después el estado lo lleva Radix.",
    },
    disabled: {
      control: "boolean",
      description: "Deshabilita el botón y sus teclas con --muted y --muted-foreground.",
    },
    "aria-label": {
      control: "text",
      description: "Nombre accesible obligatorio cuando el toggle no tiene texto visible.",
    },
  },
  args: {
    children: "Destacar",
    variant: "default",
    size: "default",
    pressed: false,
    disabled: false,
  },
  render: (args) => <ToggleDemo {...args} />,
} satisfies Meta<ToggleStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const ConIcono: Story = {
  render: () => (
    <div style={STORY_LAYOUT}>
      <Toggle defaultPressed>
        <Bold aria-hidden="true" />
        Negrita
      </Toggle>
      <Button variant="tertiary">Aplicar</Button>
    </div>
  ),
};

export const Pulsado: Story = {
  args: { pressed: true },
};

export const Deshabilitado: Story = {
  args: { disabled: true },
};
