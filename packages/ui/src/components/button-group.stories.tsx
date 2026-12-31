import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Download, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = {
  display: "flex",
  gap: "0.75rem",
  alignItems: "center",
  padding: "0.5rem",
};

/** Width the overflow story gives the row so the buttons cannot fit on one line. */
const NARROW_WIDTH = 320;

type ButtonGroupStoryArgs = {
  variant: "default" | "secondary" | "tertiary" | "outline";
  size: "sm" | "default" | "lg";
  disabled: boolean;
  "aria-label": string;
};

/**
 * El botón "Aplicar" queda fuera del grupo para que `Tab` tenga una parada
 * siguiente y se compruebe que la fila no atrapa el foco. La línea de estado
 * hace visible qué botón se activó, para que el recorrido de teclado tenga un
 * efecto observable.
 */
function ButtonGroupDemo(args: ButtonGroupStoryArgs) {
  const [ultima, setUltima] = useState("ninguna");

  return (
    <div style={STORY_LAYOUT}>
      <ButtonGroup aria-label={args["aria-label"]}>
        <Button
          variant={args.variant}
          size={args.size}
          disabled={args.disabled}
          onClick={() => setUltima("Guardar")}
        >
          Guardar
        </Button>
        <Button
          variant={args.variant}
          size={args.size}
          disabled={args.disabled}
          onClick={() => setUltima("Cancelar")}
        >
          Cancelar
        </Button>
      </ButtonGroup>
      <Button variant="tertiary">Aplicar</Button>
      <p role="status">Última acción: {ultima}</p>
    </div>
  );
}

/**
 * `ButtonGroup` es una fila de `Button` contiguos sin primitivo Radix. Los
 * botones pierden los radios interiores y el borde de unión se superpone 1 px
 * con `-ms-px`, así que tres botones se leen como una pieza con dos extremos
 * redondeados. La fila es `flex-nowrap overflow-x-auto`: en una pantalla
 * angosta se desplaza en lugar de partirse en dos líneas, porque dos botones
 * apilados dejarían de leerse como un solo control. El contenedor reserva
 * `p-[5px]`: el anillo de foco se dibuja con `outline-offset: 2px` y 3 px de
 * grosor, así que alcanza 5 px fuera del botón y con menos padding el área
 * desplazable lo recortaría.
 */
const meta = {
  title: "Forms/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Fila de botones de acción contiguos, sin Radix: cada hijo es un `Button` con su propia variante y tamaño. Los hijos pierden los radios interiores y el borde de unión se superpone 1 px con `-ms-px`, de modo que la fila se lee como una pieza con los extremos redondeados por `--radius-md`. El contenedor es `flex-nowrap overflow-x-auto` con `p-[5px]`: en móvil la fila se desplaza en lugar de partirse en dos líneas y los 5 px de padding impiden que el anillo de foco quede recortado, porque con `outline-offset: 2px` y 3 px de grosor alcanza 5 px fuera del botón. No hay estado pulsado ni `aria-pressed` (eso es `toggle-group`) y no hay navegación con flechas: los botones son controles independientes y `Tab` los recorre en orden.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "tertiary", "outline"],
      description:
        "Variante de Button que hereda cada botón de la fila: relleno, secundaria, terciaria o con borde.",
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
      description: "Tamaño de Button que hereda cada botón: cambia padding, altura y texto.",
    },
    disabled: {
      control: "boolean",
      description: "Deshabilita todos los botones de la fila con --muted y opacidad reducida.",
    },
    "aria-label": {
      control: "text",
      description: "Nombre accesible obligatorio del grupo con role=group.",
    },
  },
  args: {
    variant: "default",
    size: "default",
    disabled: false,
    "aria-label": "Acciones del formulario",
  },
  render: (args) => <ButtonGroupDemo {...args} />,
} satisfies Meta<ButtonGroupStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ConIcono: Story = {
  render: (args) => (
    <div style={STORY_LAYOUT}>
      <ButtonGroup aria-label={args["aria-label"]}>
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          <Plus aria-hidden="true" />
          Agregar
        </Button>
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          <Download aria-hidden="true" />
          Exportar
        </Button>
      </ButtonGroup>
      <Button variant="tertiary">Aplicar</Button>
    </div>
  ),
};

export const ConSeparador: Story = {
  render: (args) => (
    <div style={STORY_LAYOUT}>
      <ButtonGroup aria-label={args["aria-label"]}>
        <ButtonGroupText>Formato</ButtonGroupText>
        <ButtonGroupSeparator />
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          Guardar
        </Button>
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          Cancelar
        </Button>
      </ButtonGroup>
      <Button variant="tertiary">Aplicar</Button>
    </div>
  ),
};

export const Desbordado: Story = {
  render: (args) => (
    <div style={{ width: NARROW_WIDTH }}>
      <ButtonGroup aria-label={args["aria-label"]}>
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          Guardar borrador
        </Button>
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          Vista previa
        </Button>
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          Publicar
        </Button>
        <Button variant={args.variant} size={args.size} disabled={args.disabled}>
          Programar
        </Button>
      </ButtonGroup>
    </div>
  ),
};
