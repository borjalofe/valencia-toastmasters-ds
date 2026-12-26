import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ExpanderList } from "./expander-list";

const ITEMS = [
  {
    title: "¿Cómo me hago socio?",
    content: (
      <p>
        Ven a dos reuniones como invitado y, si te gusta, formaliza la inscripción en secretaría con
        el formulario de alta.
      </p>
    ),
  },
  {
    title: "¿Cuánto cuesta la cuota?",
    content: (
      <p>
        La cuota trimestral cubre la sala, el material de evaluación y la membresía internacional de
        Toastmasters.
      </p>
    ),
  },
  {
    title: "¿Puedo venir de invitado?",
    content: (
      <>
        <p>Puedes venir a dos sesiones sin compromiso; avísanos antes por correo.</p>
        <ul className="flex list-disc flex-col gap-1 pl-5">
          <li>Trae libreta y bolígrafo para las evaluaciones.</li>
          <li>Si quieres participar, apúntate en la hoja de roles al entrar.</li>
        </ul>
      </>
    ),
  },
];

const meta = {
  title: "Blocks/Expander list",
  component: ExpanderList,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Lista de filas desplegables con disclosure propio: un button por fila con aria-expanded y aria-controls hacia su panel, que se oculta con el atributo hidden al cerrar. No es accordion (M6): varias filas pueden estar abiertas a la vez, no hay expansión por URL ni animación de altura, así que no hace falta desactivar nada con prefers-reduced-motion. Los separadores son decorativos.",
      },
    },
  },
  argTypes: {
    items: {
      control: "object",
      description:
        "Filas de la lista: cada una con title (texto del botón) y content (contenido anidado del panel).",
    },
    defaultOpen: {
      control: "object",
      description:
        "Índices de las filas que arrancan abiertas; por defecto ninguna. El resto se abre y se cierra con clic, Enter o Space.",
    },
  },
  args: {
    items: ITEMS,
  },
} satisfies Meta<typeof ExpanderList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Colapsada",
};

export const UnaAbierta: Story = {
  name: "Una abierta",
  args: {
    defaultOpen: [0],
  },
};

export const TodasAbiertas: Story = {
  name: "Todas abiertas",
  args: {
    defaultOpen: [0, 1, 2],
  },
};
