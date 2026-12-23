import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Fragment } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.375rem", width: "18rem" };
const LABEL_LAYOUT = { fontSize: "0.875rem", fontWeight: 500 };

const FRUTAS = ["manzana", "banana", "cereza", "durazno"];

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Select de marca sobre `@radix-ui/react-select`. El trigger toma el borde de `--input`, usa `min-h-11` como única clase de altura, enfoca con `--ring`, marca el error con `--destructive` sobre `aria-invalid` y se apaga con `--muted`. El popup se rellena con `--popover`, se bordea con `--border` e ilumina el ítem activo con `--accent` y `--accent-foreground`. El teclado es el de Radix y el navegador: flechas para mover, `Inicio` y `Fin` a los extremos, `Enter` para elegir y `Escape` para cerrar sin cambiar el valor. Un ítem `disabled` se saltea.",
      },
    },
  },
  argTypes: {
    etiqueta: {
      control: { type: "text" },
      description: "Texto de la etiqueta asociada al trigger por htmlFor/id.",
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto visible mientras no hay valor elegido, pintado con --muted-foreground.",
    },
    opciones: {
      control: { type: "object" },
      description:
        "Lista de opciones disponibles. Cada entrada define su valor interno y su etiqueta visible.",
    },
    defaultValue: {
      control: { type: "select" },
      options: ["", ...FRUTAS],
      labels: {
        "": "Sin valor",
        manzana: "Manzana",
        banana: "Banana",
        cereza: "Cereza",
        durazno: "Durazno",
      },
      description:
        "Valor inicial del select. Vacío muestra el placeholder; cualquier otra opción aparece ya elegida.",
    },
    disabled: {
      control: { type: "boolean" },
      description:
        "Deshabilita el trigger: el relleno pasa a --muted, baja la opacidad y sale del orden de tabulación.",
      table: { defaultValue: { summary: "false" } },
    },
    "aria-invalid": {
      control: { type: "inline-radio" },
      options: ["false", "true"],
      labels: { false: "Válido", true: "Inválido" },
      description:
        'Con "true" el borde del trigger pasa a --destructive y el anillo --ring se conserva.',
      table: {
        defaultValue: { summary: "false" },
        type: { summary: '"true" | "false"' },
      },
    },
  },
  render: (args) => (
    <div style={STORY_LAYOUT}>
      <label htmlFor="fruta" style={LABEL_LAYOUT}>
        {args.etiqueta}
      </label>
      <Select defaultValue={args.defaultValue || undefined} disabled={args.disabled}>
        <SelectTrigger id="fruta" aria-invalid={args["aria-invalid"]}>
          <SelectValue placeholder={args.placeholder} />
        </SelectTrigger>
        <SelectContent>
          {args.opciones.map((opcion, index) => (
            <Fragment key={opcion}>
              {index === args.opciones.length - 1 ? <SelectSeparator /> : null}
              <SelectItem value={opcion} disabled={opcion === "cereza"}>
                {opcion.charAt(0).toUpperCase() + opcion.slice(1)}
              </SelectItem>
            </Fragment>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
} satisfies Meta<SelectStoryArgs>;

type SelectStoryArgs = {
  etiqueta: string;
  placeholder: string;
  opciones: string[];
  defaultValue: string;
  disabled: boolean;
  "aria-invalid": "true" | "false";
};

export default meta;
type Story = StoryObj<SelectStoryArgs>;

export const Default: Story = {
  args: {
    etiqueta: "Fruta",
    placeholder: "Elegí una fruta",
    opciones: FRUTAS,
    defaultValue: "",
    disabled: false,
    "aria-invalid": "false",
  },
  parameters: {
    docs: {
      description: {
        story: "Cerrado y sin valor: muestra el placeholder en --muted-foreground.",
      },
    },
  },
};

export const ConValor: Story = {
  args: {
    ...Default.args,
    defaultValue: "banana",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Con un valor elegido, el trigger muestra la etiqueta del ítem y su indicador de selección.",
      },
    },
  },
};

export const Invalido: Story = {
  args: {
    ...Default.args,
    defaultValue: "manzana",
    "aria-invalid": "true",
  },
  parameters: {
    docs: {
      description: {
        story:
          'Con aria-invalid="true" el borde del trigger pasa a --destructive; la opción Cereza está deshabilitada y no se puede elegir.',
      },
    },
  },
};

export const Deshabilitado: Story = {
  args: {
    ...Default.args,
    defaultValue: "durazno",
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Deshabilitado el relleno usa --muted y el trigger sale del orden de tabulación.",
      },
    },
  },
};
