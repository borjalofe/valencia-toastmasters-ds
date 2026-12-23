import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Checkbox } from "./checkbox";
import { Label } from "./label";

type CheckboxState = "unchecked" | "checked" | "indeterminate";

/**
 * `indeterminate` can only be controlled, while `checked` stays uncontrolled so
 * the story and the keyboard spec can toggle it with Space.
 */
function stateProps(estado: CheckboxState) {
  if (estado === "indeterminate") {
    return { checked: "indeterminate" as const };
  }
  if (estado === "checked") {
    return { defaultChecked: true };
  }
  return {};
}

type CheckboxStoryArgs = {
  etiqueta: string;
  estado: CheckboxState;
  disabled: boolean;
  id: string;
};

/**
 * `Checkbox` sobre `@radix-ui/react-checkbox`. La raíz mide 44 px (`size-11`) y
 * centra una caja de 18 px: el área táctil cumple el mínimo sin agrandar la
 * marca. El estado `indeterminate` se publica como `aria-checked="mixed"` y
 * Radix escribe el atributo, no el componente. El borde lee `--input`, el
 * relleno de marcado e indeterminado lee `--primary` con el glifo en
 * `--primary-foreground`, el foco usa `--ring` y el estado deshabilitado usa
 * `--muted` con `--muted-foreground` sin opacidad. `Space` alterna el valor y
 * `Tab` entra y sale del control.
 */
const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          "Casilla de verificación accesible con estados marcado, sin marcar e indeterminado. La raíz es un área táctil de 44 px con una caja de 18 px dentro; el nombre accesible llega desde `Label` con `htmlFor` en un contenedor con `gap-2`.",
      },
    },
  },
  args: {
    etiqueta: "Acepto los términos",
    estado: "checked",
    disabled: false,
    id: "acepto",
  },
  argTypes: {
    etiqueta: {
      control: "text",
      description: "Texto de la etiqueta asociada por `htmlFor`.",
    },
    estado: {
      control: "inline-radio",
      options: ["unchecked", "checked", "indeterminate"],
      description: "Estado del control: sin marcar, marcado o indeterminado.",
    },
    disabled: {
      control: "boolean",
      description: "Deshabilita el control con `--muted` y `--muted-foreground` sin opacidad.",
    },
    id: {
      control: "text",
      description: "Identificador que enlaza la casilla con su etiqueta.",
    },
  },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id={args.id} disabled={args.disabled} {...stateProps(args.estado)} />
      <Label htmlFor={args.id} className="cursor-pointer">
        {args.etiqueta}
      </Label>
    </div>
  ),
} satisfies Meta<CheckboxStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Sin marcar",
  args: { estado: "unchecked" },
};

export const Marcado: Story = {
  args: { estado: "checked" },
};

export const Indeterminado: Story = {
  args: { estado: "indeterminate" },
};

export const Deshabilitado: Story = {
  args: { estado: "checked", disabled: true },
};
