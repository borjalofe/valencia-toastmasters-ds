import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Callout } from "./callout";

const meta = {
  title: "Blocks/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Bloque de aviso con filete izquierdo de 4 px sobre superficie clara, título, cuerpo y CTA opcional con Button tertiary. A diferencia de alert no se descarta, no lleva role ni aria-live y no se anuncia en región viva: es contenido de la página. Las variantes reusan las parejas de alert: info, success, warning y highlight, donde highlight pone --highlight-strong con --highlight-foreground y nunca blanco.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "highlight"],
      description:
        "Pareja de color de la superficie y del filete: info, success, warning o highlight.",
    },
    title: {
      description: "Título del bloque, en negrita sobre la tinta de la superficie.",
    },
    children: {
      description: "Cuerpo del bloque: texto o nodos con la tinta de la superficie.",
    },
    ctaLabel: {
      description: "Texto del CTA opcional; solo se pinta si hay también ctaHref.",
    },
    ctaHref: {
      description: "Destino del CTA opcional; sin él no se renderiza ningún enfocable.",
    },
  },
  args: {
    variant: "info",
    title: "Próxima reunión de práctica",
    children: "El jueves a las 19:00 en el centro cultural, con dos discursos preparados.",
  },
} satisfies Meta<typeof Callout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {
  name: "Info",
};

export const Success: Story = {
  name: "Éxito",
  args: {
    variant: "success",
    title: "Inscripción confirmada",
    children: "Tu plaza para el concurso de oratoria queda reservada hasta el viernes.",
  },
};

export const Warning: Story = {
  name: "Aviso",
  args: {
    variant: "warning",
    title: "Cambio de aula",
    children: "La reunión de esta semana se muda al aula 2 por las obras del salón.",
  },
};

export const Highlight: Story = {
  name: "Destacado",
  args: {
    variant: "highlight",
    title: "Concurso anual de oratoria",
    children: "Las inscripciones cierran el 30 de noviembre y hay doce plazas.",
  },
};

export const ConCta: Story = {
  name: "Con CTA",
  args: {
    ctaLabel: "Reservar mi plaza",
    ctaHref: "#inscripcion",
  },
};
