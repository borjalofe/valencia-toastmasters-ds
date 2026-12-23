import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Label } from "./label";
import { Switch } from "./switch";

type SwitchStoryArgs = {
  etiqueta: string;
  encendido: boolean;
  disabled: boolean;
};

/**
 * `Switch` sobre `@radix-ui/react-switch`. A diferencia de `Checkbox`, que
 * confirma una elección dentro de un formulario, el switch aplica un cambio
 * en el momento: la pista apagada lee `--brand-surface-500` y la encendida
 * `--primary`, el pulgar pasa de `--brand-ink-900` a `--primary-foreground` y
 * recorre 16 px dentro de una pista de 40×24 px. La raíz mide 44 px (`size-11`)
 * y recibe el foco con el anillo `--ring`; el estado deshabilitado usa
 * `--muted` con `--muted-foreground` y sin opacidad. `Space` y el clic
 * alternan `aria-checked`, que publica Radix y el componente nunca escribe.
 */
const meta = {
  title: "Components/Switch",
  component: Switch,
  parameters: {
    docs: {
      description: {
        component:
          "Interruptor de encendido inmediato, distinto de `Checkbox`: el switch aplica el cambio al instante, mientras la casilla confirma una elección que se envía con el formulario. `Space` y el clic alternan `aria-checked`; el nombre accesible llega desde `Label htmlFor`.",
      },
    },
  },
  args: {
    etiqueta: "Recibir recordatorios",
    encendido: false,
    disabled: false,
  },
  argTypes: {
    etiqueta: {
      control: "text",
      description:
        "Texto de la etiqueta asociada por `htmlFor`; es el nombre accesible del switch.",
    },
    encendido: {
      control: "boolean",
      description:
        "Estado inicial: apagado deja la pista en `--brand-surface-500` y encendido la pasa a `--primary`.",
    },
    disabled: {
      control: "boolean",
      description:
        "Deshabilita el switch con `--muted` y `--muted-foreground`, sin opacidad, y lo saca del orden de tabulación.",
    },
  },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Switch id="recordatorios" defaultChecked={args.encendido} disabled={args.disabled} />
      <Label htmlFor="recordatorios" className="cursor-pointer">
        {args.etiqueta}
      </Label>
    </div>
  ),
} satisfies Meta<SwitchStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Encendido: Story = {
  args: { encendido: true },
};

export const Deshabilitado: Story = {
  args: { disabled: true },
};

export const DeshabilitadoEncendido: Story = {
  name: "Deshabilitado encendido",
  args: { encendido: true, disabled: true },
};
