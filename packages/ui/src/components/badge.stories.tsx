import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Badge } from "./badge";

type BadgeStoryArgs = {
  variant: "default" | "highlight" | "outline" | "label";
  texto: string;
};

/**
 * `Badge` en HTML plano, sin primitiva Radix: la raíz es un `span` sin `role` ni
 * `onClick`. No es interactivo ni descartable. `default` usa
 * `--brand-maroon-500` con `--brand-surface-0`; `highlight` usa `--highlight`
 * con `--highlight-foreground`; `outline` no tiene relleno y lleva `--border`
 * con `--foreground`; `label` repite esa superficie en mayúsculas con
 * `--tracking-caps`. Ninguna variante pone blanco sobre `--highlight-strong`,
 * que mide 1.99:1.
 */
const meta = {
  title: "Components/Badge",
  parameters: {
    docs: {
      description: {
        component:
          "Etiqueta de estado en HTML plano, sin Radix: la raíz es un `span` sin `role` ni `onClick`, así que no se enfoca ni se descarta. `default` usa `--brand-maroon-500` con `--brand-surface-0`; `highlight` usa `--highlight` con `--highlight-foreground`; `outline` va sin relleno con `--border` y `--foreground`; `label` es la versión en mayúsculas con `--tracking-caps`. Ninguna variante combina blanco con `--highlight-strong` porque ese par mide 1.99:1.",
      },
    },
  },
  args: {
    variant: "default",
    texto: "Nuevo",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "highlight", "outline", "label"],
      description:
        "Superficie del badge: `default` (`--brand-maroon-500` con `--brand-surface-0`), `highlight` (`--highlight` con `--highlight-foreground`), `outline` (`--border` y `--foreground` sin relleno) o `label` (igual a `outline` en mayúsculas y con `--tracking-caps`).",
    },
    texto: {
      control: "text",
      description: "Texto visible del badge. Tiene que leerse solo, sin depender del color.",
    },
  },
  render: (args) => <Badge variant={args.variant}>{args.texto}</Badge>,
} satisfies Meta<BadgeStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Highlight: Story = {
  args: { variant: "highlight", texto: "Destacado" },
};

export const Outline: Story = {
  args: { variant: "outline", texto: "Borrador" },
};

export const Label: Story = {
  args: { variant: "label", texto: "Sesión" },
};
