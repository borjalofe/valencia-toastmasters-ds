import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea } from "./textarea";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.375rem", width: "24rem" };
const LABEL_LAYOUT = { fontSize: "0.875rem", fontWeight: 500 };

const LONG_VALUE = Array.from({ length: 30 }, (_, index) => `Línea ${index + 1}`).join("\n");

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Campo de texto de varias líneas sobre el `<textarea>` nativo, sin primitiva Radix. Comparte la capa de borde con `input`: borde `--input`, relleno `--background`, anillo de foco `--ring`, borde inválido `--destructive` y relleno deshabilitado `--muted`. Usa `min-h-22` como única clase de altura y `resize-y`, así que se redimensiona solo en vertical y un valor largo hace scroll interno. Sin autosize ni contador: eso pertenece a `field`.",
      },
    },
  },
  argTypes: {
    rows: {
      control: { type: "number" },
      description:
        "Número de filas visibles del `<textarea>`; la altura mínima la fija `min-h-22` y el usuario puede estirarlo en vertical.",
      table: { type: { summary: "number" } },
    },
    placeholder: {
      control: { type: "text" },
      description:
        "Texto de ayuda vacío, pintado con --muted-foreground. No reemplaza a la etiqueta ni al nombre accesible.",
      table: { type: { summary: "string" } },
    },
    defaultValue: {
      control: { type: "text" },
      description:
        "Valor inicial del campo. Con un texto largo el contenido supera la altura mínima y hace scroll interno.",
      table: { type: { summary: "string" } },
    },
    name: {
      control: { type: "text" },
      description: "Nombre del control al enviar el formulario.",
      table: { type: { summary: "string" } },
    },
    required: {
      control: { type: "boolean" },
      description: "Marca el campo como obligatorio para la validación nativa del navegador.",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: { type: "boolean" },
      description:
        "Deshabilita el campo: el relleno pasa a --muted, baja la opacidad y sale del orden de tabulación.",
      table: { defaultValue: { summary: "false" } },
    },
    "aria-invalid": {
      control: { type: "inline-radio" },
      options: ["false", "true"],
      labels: { false: "Válido", true: "Inválido" },
      description:
        'Con "true" el borde pasa a --destructive y el anillo de foco --ring se conserva.',
      table: {
        defaultValue: { summary: "false" },
        type: { summary: '"true" | "false"' },
      },
    },
    className: {
      control: { type: "text" },
      description: "Clases extra que se suman a las de la variante, por ejemplo un ancho fijo.",
    },
  },
  render: (args) => (
    <div style={STORY_LAYOUT}>
      <label htmlFor={args.id ?? "message"} style={LABEL_LAYOUT}>
        Mensaje
      </label>
      <Textarea {...args} />
    </div>
  ),
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: "message",
    placeholder: "Contanos en qué podemos ayudarte",
  },
  parameters: {
    docs: {
      description: {
        story: "El campo vacío con su etiqueta asociada por htmlFor/id.",
      },
    },
  },
};

export const ConValor: Story = {
  args: {
    id: "message-value",
    defaultValue: "Quiero inscribirme en el próximo encuentro.",
  },
  parameters: {
    docs: {
      description: {
        story: "El campo con un valor corto: no necesita scroll y conserva su altura mínima.",
      },
    },
  },
};

export const ValorLargo: Story = {
  args: {
    id: "message-long",
    defaultValue: LONG_VALUE,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Con treinta líneas el contenido supera la altura mínima: el campo hace scroll interno en lugar de crecer.",
      },
    },
  },
};

export const Invalido: Story = {
  args: {
    id: "message-invalid",
    defaultValue: "Mensaje demasiado corto",
    "aria-invalid": "true",
  },
  parameters: {
    docs: {
      description: {
        story:
          'Con aria-invalid="true" el borde pasa a --destructive y el anillo de foco se conserva.',
      },
    },
  },
};

export const Deshabilitado: Story = {
  args: {
    id: "message-disabled",
    defaultValue: "Este campo ya no se puede editar",
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Deshabilitado el relleno usa --muted y el campo sale del orden de tabulación.",
      },
    },
  },
};
