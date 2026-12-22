import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./input";

const TYPES = ["text", "email", "password", "search", "tel", "url", "number"] as const;

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.375rem", width: "18rem" };

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Campo de texto del sistema de diseño sobre el `<input>` nativo, sin primitiva Radix. El borde usa `--input`, el relleno `--background` y el foco `--ring`; con `aria-invalid` el borde pasa a `--destructive` y con `disabled` el relleno pasa a `--muted`. La altura mínima es de 44 px.",
      },
    },
  },
  argTypes: {
    type: {
      control: { type: "select" },
      options: [...TYPES],
      labels: {
        text: "Texto",
        email: "Correo",
        password: "Contraseña",
        search: "Búsqueda",
        tel: "Teléfono",
        url: "URL",
        number: "Número",
      },
      description:
        "Tipo de dato que espera el campo. Cambia el teclado del móvil y la validación del navegador; correo muestra la dirección de ejemplo.",
      table: { defaultValue: { summary: "text" } },
    },
    placeholder: {
      control: { type: "text" },
      description:
        "Texto de ayuda que se ve mientras el campo está vacío. No reemplaza a la etiqueta visible.",
    },
    defaultValue: {
      control: { type: "text" },
      description: "Valor con el que arranca el campo cuando no se controla desde fuera.",
    },
    name: {
      control: { type: "text" },
      description: "Nombre del campo en el formulario, el que llega al enviarlo.",
    },
    required: {
      control: { type: "boolean" },
      description: "Marca el campo como obligatorio para la validación del navegador.",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: { type: "boolean" },
      description:
        "Bloquea la edición, rellena el campo con --muted y lo saca del recorrido del teclado.",
      table: { defaultValue: { summary: "false" } },
    },
    "aria-invalid": {
      control: { type: "inline-radio" },
      options: [false, true],
      labels: { false: "Válido", true: "Inválido" },
      description:
        "Marca el campo como inválido para lectores de pantalla y pinta el borde con --destructive sin quitar el anillo de foco.",
      table: {
        defaultValue: { summary: "undefined" },
        type: { summary: 'boolean | "false" | "true" | "grammar" | "spelling"' },
      },
    },
    className: {
      control: { type: "text" },
      description: "Clases extra que se suman a las del campo, por ejemplo un ancho fijo.",
    },
  },
  render: (args) => (
    <div style={STORY_LAYOUT}>
      <label htmlFor="input-story">Email</label>
      <Input id="input-story" {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: "email",
    name: "email",
    placeholder: "nombre@valenciatoastmasters.es",
    disabled: false,
    required: false,
    "aria-invalid": false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "El campo vacío con su etiqueta visible y el texto de ejemplo. Los controles cambian cada propiedad.",
      },
    },
  },
};

export const ConValor: Story = {
  args: {
    type: "email",
    name: "email",
    defaultValue: "socia@valenciatoastmasters.es",
    disabled: false,
    required: false,
    "aria-invalid": false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "El campo con texto escrito, para revisar el contraste del valor y del cursor sobre --background.",
      },
    },
  },
};

export const Invalido: Story = {
  args: {
    type: "email",
    name: "email",
    defaultValue: "socia@",
    "aria-invalid": true,
    disabled: false,
    required: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Estado inválido: el borde usa --destructive y el anillo de foco sigue en --ring cuando el campo recibe foco.",
      },
    },
  },
};

export const Deshabilitado: Story = {
  args: {
    type: "email",
    name: "email",
    placeholder: "nombre@valenciatoastmasters.es",
    disabled: true,
    required: false,
    "aria-invalid": false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Estado deshabilitado: el relleno pasa a --muted y el campo sale del recorrido del teclado.",
      },
    },
  },
};
