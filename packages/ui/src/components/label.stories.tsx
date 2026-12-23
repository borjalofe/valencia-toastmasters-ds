import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Label } from "./label";

const VARIANTS = ["default", "row"] as const;

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.375rem", width: "18rem" };
const ROW_LAYOUT = { width: "18rem" };
const CONTROL_LAYOUT = {
  minHeight: "2.75rem",
  border: "1px solid var(--input)",
  padding: "0 0.75rem",
};

const meta = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'Etiqueta del sistema de diseño sobre el `<label>` nativo, sin primitiva Radix. El texto usa `--foreground` y el marcador `*` de obligatorio se pinta con `--destructive`. `htmlFor` es obligatorio en el tipo, así que una etiqueta sin control no compila; con `required` el asterisco queda oculto para lectores de pantalla y el texto `sr-only` "(obligatorio)" entra en el nombre accesible. La variante `row` deja la etiqueta y el control en fila con 8 px de separación.',
      },
    },
  },
  argTypes: {
    htmlFor: {
      control: { type: "text" },
      description:
        "Id del control al que nombra la etiqueta. Es obligatorio: sin él el componente no compila.",
      table: { type: { summary: "string" } },
    },
    required: {
      control: { type: "boolean" },
      description:
        'Agrega el asterisco en --destructive, lo oculta a lectores de pantalla y suma el texto sr-only "(obligatorio)".',
      table: { defaultValue: { summary: "false" } },
    },
    variant: {
      control: { type: "select" },
      options: [...VARIANTS],
      labels: { default: "Predeterminada", row: "Fila" },
      description:
        "Disposición de la etiqueta. En fila queda junto al control con 8 px de separación.",
      table: {
        defaultValue: { summary: "default" },
        type: { summary: '"default" | "row"' },
      },
    },
    children: {
      control: { type: "text" },
      description: "Texto visible de la etiqueta; es el nombre accesible del control.",
      table: { type: { summary: "ReactNode" } },
    },
    className: {
      control: { type: "text" },
      description: "Clases extra que se suman a las de la variante, por ejemplo un ancho fijo.",
    },
  },
  render: (args) => (
    <div style={STORY_LAYOUT}>
      <Label {...args} />
      <input id={args.htmlFor} style={CONTROL_LAYOUT} />
    </div>
  ),
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    htmlFor: "email",
    required: false,
    variant: "default",
    children: "Email",
  },
  parameters: {
    docs: {
      description: {
        story:
          "La etiqueta predeterminada sobre un campo de texto: el clic en el texto lleva el foco al control asociado por htmlFor.",
      },
    },
  },
};

export const Obligatorio: Story = {
  args: {
    htmlFor: "email-required",
    required: true,
    variant: "default",
    children: "Email",
  },
  parameters: {
    docs: {
      description: {
        story:
          'Con required el asterisco se pinta en --destructive y el nombre accesible del campo pasa a "Email (obligatorio)".',
      },
    },
  },
};

export const Fila: Story = {
  args: {
    htmlFor: "email-row",
    required: false,
    variant: "row",
    children: "Email",
  },
  render: (args) => (
    <Label {...args} variant="row" style={ROW_LAYOUT}>
      <span>{args.children}</span>
      <input id={args.htmlFor} style={CONTROL_LAYOUT} />
    </Label>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "La variante row pone el texto y el control en la misma fila con 8 px de separación, sin perder la asociación htmlFor/id.",
      },
    },
  },
};
