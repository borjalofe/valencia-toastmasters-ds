import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.375rem", width: "20rem" };

type ButtonSize = "xs" | "sm" | "icon-xs" | "icon-sm";

type DemoArgs = {
  align: "inline-start" | "inline-end";
  addon: string;
  actionLabel: string;
  buttonSize: ButtonSize;
  placeholder: string;
  defaultValue: string;
  disabled: boolean;
  invalid: boolean;
  multiline: boolean;
};

function InputGroupDemo({
  align,
  addon,
  actionLabel,
  buttonSize,
  placeholder,
  defaultValue,
  disabled,
  invalid,
  multiline,
}: DemoArgs) {
  const [applied, setApplied] = useState(0);

  return (
    <div style={STORY_LAYOUT}>
      <InputGroup>
        {addon && align === "inline-start" ? (
          <InputGroupAddon align="inline-start">
            <InputGroupText>{addon}</InputGroupText>
          </InputGroupAddon>
        ) : null}
        {multiline ? (
          <InputGroupTextarea
            aria-label="Correo electrónico"
            aria-invalid={invalid || undefined}
            placeholder={placeholder}
            defaultValue={defaultValue}
            disabled={disabled}
          />
        ) : (
          <InputGroupInput
            aria-label="Correo electrónico"
            aria-invalid={invalid || undefined}
            placeholder={placeholder}
            defaultValue={defaultValue}
            disabled={disabled}
          />
        )}
        {addon && align === "inline-end" ? (
          <InputGroupAddon align="inline-end">
            <InputGroupText>{addon}</InputGroupText>
          </InputGroupAddon>
        ) : null}
        {actionLabel ? (
          <InputGroupAddon align="inline-end">
            <InputGroupButton size={buttonSize} onClick={() => setApplied((count) => count + 1)}>
              {actionLabel}
            </InputGroupButton>
          </InputGroupAddon>
        ) : null}
      </InputGroup>
      {applied > 0 ? <p role="status">{`Aplicado ${applied}`}</p> : null}
    </div>
  );
}

const meta = {
  title: "Forms/InputGroup",
  component: InputGroupDemo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'Grupo de campo que envuelve a `Input` o `Textarea` y les suma addons con texto o un botón. El borde y el anillo son del envoltorio y no del control interno: `InputGroup` pinta `--input` en los cuatro lados, `--ring` con offset de 2 px en `:focus-within`, `--destructive` cuando el control interno tiene `aria-invalid="true"` y `--muted` con `--muted-foreground` cuando está deshabilitado. El control interno no pinta borde ni anillo propios para que el anillo no se duplique. El separador entre addon y control usa `--input`, nunca `--border`, porque `--border` agrupa contenido y no puede delimitar un campo. La altura mínima es de 44 px y no hay altura fija.',
      },
    },
  },
  argTypes: {
    align: {
      control: { type: "select" },
      options: ["inline-start", "inline-end"],
      labels: { "inline-start": "Inicial", "inline-end": "Final" },
      description:
        "Lado del addon en el grupo. `inline-start` lo deja antes del control con el separador a la derecha; `inline-end` lo deja después con el separador a la izquierda.",
      table: { defaultValue: { summary: "inline-start" } },
    },
    addon: {
      control: { type: "text" },
      description:
        "Texto del addon (`InputGroupText`). Vacío no dibuja addon; con contenido muestra el prefijo o el sufijo según `align`.",
    },
    actionLabel: {
      control: { type: "text" },
      description:
        "Texto del botón del addon (`InputGroupButton`). Vacío no dibuja botón; con contenido aparece el addon final interactivo.",
    },
    buttonSize: {
      control: { type: "select" },
      options: ["xs", "sm", "icon-xs", "icon-sm"],
      labels: {
        xs: "Extra pequeño",
        sm: "Pequeño",
        "icon-xs": "Icono extra pequeño",
        "icon-sm": "Icono pequeño",
      },
      description:
        "Tamaño del botón del addon. Los cuatro tamaños de `InputGroupButton`; las variantes de color son las mismas de `Button`.",
      table: { defaultValue: { summary: "sm" } },
    },
    placeholder: {
      control: { type: "text" },
      description:
        "Texto de ejemplo que se ve mientras el control interno está vacío. No reemplaza a la etiqueta accesible.",
    },
    defaultValue: {
      control: { type: "text" },
      description: "Valor con el que arranca el control interno cuando no se controla desde fuera.",
    },
    disabled: {
      control: { type: "boolean" },
      description:
        "Bloquea el control interno, rellena el envoltorio con --muted y pinta el texto con --muted-foreground.",
      table: { defaultValue: { summary: "false" } },
    },
    invalid: {
      control: { type: "boolean" },
      description:
        "Pone aria-invalid en el control interno: la raíz recibe data-invalid y el borde del envoltorio pasa a --destructive sin quitar el anillo de foco.",
      table: { defaultValue: { summary: "false" } },
    },
    multiline: {
      control: { type: "boolean" },
      description:
        "Cambia `InputGroupInput` por `InputGroupTextarea`. El grupo crece con el control porque no hay altura fija.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  render: (args) => <InputGroupDemo key={JSON.stringify(args)} {...args} />,
} satisfies Meta<typeof InputGroupDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    align: "inline-start",
    addon: "",
    actionLabel: "",
    buttonSize: "sm",
    placeholder: "nombre@valenciatoastmasters.es",
    defaultValue: "",
    disabled: false,
    invalid: false,
    multiline: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "El grupo solo con su control: el envoltorio es dueño del borde `--input` y del anillo `--ring`, y el `Input` interno no pinta ninguno de los dos. Los controles cambian cada propiedad.",
      },
    },
  },
};

export const ConAddonInicial: Story = {
  args: {
    align: "inline-start",
    addon: "https://",
    actionLabel: "",
    buttonSize: "sm",
    placeholder: "valenciatoastmasters.es/aviso",
    defaultValue: "",
    disabled: false,
    invalid: false,
    multiline: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Addon inicial sobre un `InputGroupTextarea`: el texto de prefijo va antes del control en el orden del DOM y el separador que los une usa `--input`. El grupo crece con el textarea y conserva la altura mínima de 44 px.",
      },
    },
  },
};

export const ConBotonAccion: Story = {
  args: {
    align: "inline-end",
    addon: "",
    actionLabel: "Aplicar",
    buttonSize: "sm",
    placeholder: "nombre@valenciatoastmasters.es",
    defaultValue: "",
    disabled: false,
    invalid: false,
    multiline: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Addon final con un `InputGroupButton` de tamaño `sm` y variante `ghost`. El botón queda después del control, se activa con Enter o con Space y anuncia el resultado en una región `status`.",
      },
    },
  },
};

export const Invalido: Story = {
  args: {
    align: "inline-start",
    addon: "@",
    actionLabel: "",
    buttonSize: "sm",
    placeholder: "socia",
    defaultValue: "socia@",
    disabled: false,
    invalid: true,
    multiline: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Estado inválido: el control interno lleva `aria-invalid="true"`, la raíz del grupo queda con `data-invalid="true"` y el borde del envoltorio pasa a `--destructive` sin quitar el anillo de foco.',
      },
    },
  },
};
