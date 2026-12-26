import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Field, FieldDescription, FieldError, FieldLabel, useFieldControl } from "./field";
import { Input } from "./input";

type DemoArgs = {
  orientation: "vertical" | "horizontal" | "responsive";
  required: boolean;
  description: string;
  error: string;
};

function DemoControl({ placeholder }: { placeholder: string }) {
  const control = useFieldControl();
  return <Input {...control} placeholder={placeholder} />;
}

function FieldDemo({ orientation, required, description, error }: DemoArgs) {
  return (
    <Field orientation={orientation} required={required} className="max-w-md">
      <FieldLabel>Correo electrónico</FieldLabel>
      <DemoControl placeholder="nombre@ejemplo.com" />
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      {error ? <FieldError>{error}</FieldError> : null}
    </Field>
  );
}

const meta = {
  title: "Forms/Field",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'Campo de formulario compuesto sobre HTML, sin Radix y sin librería de formularios. `Field` genera un id base y lo reparte por contexto: `FieldLabel` lo usa como `htmlFor` del control, `FieldDescription` y `FieldError` se registran mientras están montados y arman el `aria-describedby` del control con las partes que existen de verdad. El control lo elige quien consume: `useFieldControl()` devuelve el `id`, el `aria-describedby` y `aria-invalid` para esparcir sobre `Input`, `Textarea`, `Select` o cualquier otro. Con `FieldError` montado la raíz pasa a `data-invalid` y el mensaje se anuncia por `role="alert"`. El `FieldError` resuelve el texto desde `children`, desde `errors` o desde una función de mensaje.',
      },
    },
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal", "responsive"],
      description:
        "Disposición del campo: `vertical` apila etiqueta y control, `horizontal` los pone en fila y `responsive` apila en pantallas angostas y pasa a fila desde `md`.",
    },
    required: {
      control: "boolean",
      description:
        "Marca el campo como obligatorio: `FieldLabel` pinta el asterisco en `--destructive` y añade el texto oculto (obligatorio) al nombre accesible.",
    },
    description: {
      control: "text",
      description:
        "Texto de `FieldDescription`. Vacío, la descripción no se renderiza y el control no la referencia.",
    },
    error: {
      control: "text",
      description:
        "Texto de `FieldError`. Vacío, el campo se muestra válido y la raíz no lleva `data-invalid`.",
    },
  },
  args: {
    orientation: "vertical",
    required: false,
    description: "Lo usamos solo para avisarte cuando cambia la sala de la reunión.",
    error: "",
  },
  render: (args) => <FieldDemo {...args} />,
} satisfies Meta<DemoArgs>;

export default meta;

type Story = StoryObj<DemoArgs>;

export const Vertical: Story = {};

export const Horizontal: Story = {
  args: { orientation: "horizontal" },
};

export const Responsive: Story = {
  args: { orientation: "responsive" },
};

export const ConError: Story = {
  args: { error: "El correo no tiene un formato válido." },
};
