import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Label } from "./label";
import { RadioGroup, RadioGroupItem } from "./radio-group";

type Canal = "llamada" | "correo" | "visita";

const CANALES: { valor: Canal; etiqueta: string }[] = [
  { valor: "llamada", etiqueta: "Llamada" },
  { valor: "correo", etiqueta: "Correo" },
  { valor: "visita", etiqueta: "Visita" },
];

type RadioGroupStoryArgs = {
  "aria-label": string;
  valor: Canal | "";
  conDeshabilitado: boolean;
  disabled: boolean;
};

/**
 * `RadioGroup` sobre `@radix-ui/react-radio-group`. El grupo exige
 * `aria-label` o `aria-labelledby` en el tipo, así que una historia sin nombre
 * no compila. Cada ítem mide 44 px (`size-11`) y centra un círculo de 18 px:
 * el borde lee `--input`, el borde y el punto del estado elegido leen
 * `--primary`, el foco usa `--ring` y el estado deshabilitado usa `--muted` con
 * `--muted-foreground`. Las flechas mueven foco y selección, `Tab` entra al
 * grupo en una sola parada y sale de una vez; el componente no agrega
 * `onKeyDown` propio.
 */
const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component:
          "Grupo de opciones exclusivas con nombre accesible obligatorio. Las flechas mueven el foco y la selección, `Tab` recorre el grupo en una sola parada y un ítem deshabilitado no se selecciona ni recibe foco.",
      },
    },
  },
  args: {
    "aria-label": "Canal",
    valor: "llamada",
    conDeshabilitado: false,
    disabled: false,
  },
  argTypes: {
    "aria-label": {
      control: "text",
      description: "Nombre accesible del grupo; el tipo también acepta `aria-labelledby`.",
    },
    valor: {
      control: "inline-radio",
      options: ["llamada", "correo", "visita"],
      description: "Opción elegida al abrir la historia.",
    },
    conDeshabilitado: {
      control: "boolean",
      description: "Deshabilita el último ítem para mostrar que no recibe foco ni selección.",
    },
    disabled: {
      control: "boolean",
      description: "Deshabilita el grupo completo con `--muted` y `--muted-foreground`.",
    },
  },
  render: (args) => (
    <RadioGroup
      aria-label={args["aria-label"]}
      name="canal"
      defaultValue={args.valor === "" ? undefined : args.valor}
      disabled={args.disabled}
    >
      {CANALES.map((canal, index) => (
        <div key={canal.valor} className="flex items-center gap-2">
          <RadioGroupItem
            id={`canal-${canal.valor}`}
            value={canal.valor}
            disabled={args.conDeshabilitado && index === CANALES.length - 1}
          />
          <Label htmlFor={`canal-${canal.valor}`} className="cursor-pointer">
            {canal.etiqueta}
          </Label>
        </div>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<RadioGroupStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SinSeleccion: Story = {
  name: "Sin selección",
  args: { valor: "" },
};

export const ConDeshabilitado: Story = {
  name: "Con ítem deshabilitado",
  args: { conDeshabilitado: true },
};

export const Deshabilitado: Story = {
  args: { disabled: true },
};
