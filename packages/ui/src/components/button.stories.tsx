import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, type ButtonProps } from "./button";

const VARIANTS = [
  "default",
  "destructive",
  "outline",
  "secondary",
  "tertiary",
  "ghost",
  "link",
] as const;
const SIZES = ["default", "sm", "lg", "icon"] as const;

/**
 * La story envuelve el texto en un enlace cuando `asChild` está activo, para que
 * el control se pueda probar desde el panel sin dejar un hijo de texto inválido.
 */
function ButtonStory({ asChild, children, ...args }: ButtonProps) {
  if (asChild) {
    return (
      <Button asChild {...args}>
        <a href="#inscripcion">{children}</a>
      </Button>
    );
  }

  return <Button {...args}>{children}</Button>;
}

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Botón del sistema de diseño. Cambiá la variante para ajustar el peso visual, la talla para el alto y el relleno, y activá `disabled` para ver el estado bloqueado. Con `asChild` el botón se aplica a un enlace sin anidar un `<button>`.",
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [...VARIANTS],
      labels: {
        default: "Predeterminado",
        destructive: "Destructivo",
        outline: "Contorno",
        secondary: "Secundario",
        ghost: "Fantasma",
        link: "Enlace",
      },
      description:
        "Peso visual del botón. Usá destructivo para confirmar una acción que borra datos y enlace cuando el botón navega a otra página.",
      table: {
        defaultValue: { summary: "default" },
        type: {
          summary: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
        },
      },
    },
    size: {
      control: { type: "select" },
      options: [...SIZES],
      labels: {
        default: "Predeterminada",
        sm: "Chica",
        lg: "Grande",
        icon: "Solo icono",
      },
      description:
        "Alto y relleno del botón. Solo icono deja un cuadrado sin texto, para acciones con un símbolo y un nombre accesible.",
      table: {
        defaultValue: { summary: "default" },
        type: { summary: '"default" | "sm" | "lg" | "icon"' },
      },
    },
    asChild: {
      control: { type: "boolean" },
      description:
        "Aplica las clases del botón a un enlace en lugar de renderizar un <button>, para no anidar dos controles.",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: { type: "boolean" },
      description: "Bloquea el clic y saca el botón del recorrido del teclado.",
      table: { defaultValue: { summary: "false" } },
    },
    children: {
      control: { type: "text" },
      description: "Texto visible del botón; es su nombre accesible.",
      table: { type: { summary: "ReactNode" } },
    },
    type: {
      control: { type: "select" },
      options: ["button", "submit", "reset"],
      labels: { button: "Botón", submit: "Enviar", reset: "Restablecer" },
      description:
        "Tipo del botón cuando se usa dentro de un formulario. Por omisión es button, que nunca envía un formulario.",
      table: { defaultValue: { summary: "button" } },
    },
    className: {
      control: { type: "text" },
      description: "Clases extra que se suman a las de la variante, por ejemplo un ancho fijo.",
    },
  },
  render: (args) => <ButtonStory {...args} />,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Inscribirme",
    variant: "default",
    size: "default",
    asChild: false,
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "El botón primario con el texto por omisión. Los controles de arriba cambian cada propiedad.",
      },
    },
  },
};

export const Variants: Story = {
  args: {
    children: "Inscribirme",
    asChild: false,
  },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
      {VARIANTS.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Las seis variantes en fila para comparar el peso visual de cada una.",
      },
    },
  },
};

export const Sizes: Story = {
  args: {
    children: "Inscribirme",
    asChild: false,
  },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
      {SIZES.map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Las cuatro tallas en fila, incluida la talla de solo icono.",
      },
    },
  },
};

export const AsChild: Story = {
  args: {
    children: "Inscribirme",
    variant: "outline",
    asChild: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Con asChild el botón presta sus clases a un enlace: recibís un <a> con aspecto de botón y sin <button> anidado.",
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    children: "Inscribirme",
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: "El estado deshabilitado baja la opacidad y bloquea el clic y el teclado.",
      },
    },
  },
};
