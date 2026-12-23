import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Separator } from "./separator";

type SeparatorStoryArgs = {
  orientation: "horizontal" | "vertical";
  decorative: boolean;
};

/**
 * `Separator` sobre `@radix-ui/react-separator`: un filete de 1 px en
 * `--border`, nunca `--input` (ese token es del borde de los controles). Por
 * defecto es decorativo, así que Radix publica `role="none"` y el separador no
 * aparece en el árbol accesible; con `decorative={false}` expone
 * `role="separator"` y `aria-orientation`. El componente no escribe ninguno de
 * los dos atributos.
 */
const meta = {
  title: "Components/Separator",
  parameters: {
    docs: {
      description: {
        component:
          'Filete de 1 px en `--border`, nunca `--input`. Con `decorative` en `true`, que es el valor por defecto, Radix publica `role="none"` y el separador queda fuera del árbol accesible; con `decorative={false}` expone `role="separator"` y `aria-orientation` (sólo vertical, porque horizontal es el valor implícito). El componente no escribe `role` ni `aria-orientation`: son del primitivo. No tiene elementos enfocables, así que no hay recorrido de teclado.',
      },
    },
  },
  args: {
    orientation: "horizontal",
    decorative: true,
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description:
        "Eje del filete: `horizontal` dibuja `h-px` a lo ancho y `vertical` dibuja `w-px` a lo alto.",
    },
    decorative: {
      control: "boolean",
      description:
        'Con `true` (por defecto) el primitivo publica `role="none"` y el separador no se anuncia; con `false` publica `role="separator"` y, si es vertical, `aria-orientation="vertical"`.',
    },
  },
  render: (args) => (
    <div
      className={
        args.orientation === "vertical" ? "flex h-16 items-center" : "flex w-64 flex-col gap-2"
      }
    >
      <span>Primera sección</span>
      <Separator orientation={args.orientation} decorative={args.decorative} />
      <span>Segunda sección</span>
    </div>
  ),
} satisfies Meta<SeparatorStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Semantico: Story = {
  name: "Semántico",
  args: { decorative: false },
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
};

export const VerticalSemantico: Story = {
  name: "Vertical semántico",
  args: { orientation: "vertical", decorative: false },
};
