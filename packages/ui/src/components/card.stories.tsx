import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";

type CardStoryArgs = {
  variante: "default" | "navy";
  titulo: string;
  descripcion: string;
  cuerpo: string;
  pie: string;
};

/**
 * `Card` en HTML plano, sin primitiva Radix. En reposo no tiene sombra: la
 * elevación vive sólo en `hover:`, donde se combinan `--shadow-card` y una
 * subida de 2 px (`-translate-y-0.5`). La variante `navy` lee `--info` con
 * `--info-foreground` y lleva ese color también a la descripción; la `default`
 * usa `--border`, `--foreground` y `--muted-foreground`.
 */
const meta = {
  title: "Components/Card",
  parameters: {
    docs: {
      description: {
        component:
          "Tarjeta sin sombra en reposo: la elevación aparece sólo en `hover:` con `--shadow-card` y `-translate-y-0.5`. La variante `navy` aplica `--info` y `--info-foreground` al texto y a la descripción, mientras `default` usa `--border`, `--foreground` y `--muted-foreground`. No lleva `onClick` en la raíz: si la tarjeta tiene que ser accionable, va un botón o un enlace adentro.",
      },
    },
  },
  args: {
    variante: "default",
    titulo: "Reunión de marzo",
    descripcion: "Jueves 19:00, aula 3.",
    cuerpo: "Traé tu guion impreso y el cronómetro cargado.",
    pie: "Confirmá antes del martes.",
  },
  argTypes: {
    variante: {
      control: "select",
      options: ["default", "navy"],
      description:
        "Superficie de la tarjeta: `default` usa `--border`, `--foreground` y `--muted-foreground`; `navy` usa `--info` con `--info-foreground` también en la descripción.",
    },
    titulo: {
      control: "text",
      description: "Texto de `CardTitle`, el encabezado de la tarjeta.",
    },
    descripcion: {
      control: "text",
      description: "Texto de `CardDescription`, que hereda el color de la variante.",
    },
    cuerpo: {
      control: "text",
      description: "Texto de `CardContent`, el cuerpo de la tarjeta.",
    },
    pie: {
      control: "text",
      description: "Texto de `CardFooter`, la línea de cierre.",
    },
  },
  render: (args) => (
    <Card variant={args.variante} className="max-w-sm">
      <CardHeader>
        <CardTitle>{args.titulo}</CardTitle>
        <CardDescription>{args.descripcion}</CardDescription>
      </CardHeader>
      <CardContent>{args.cuerpo}</CardContent>
      <CardFooter>{args.pie}</CardFooter>
    </Card>
  ),
} satisfies Meta<CardStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Navy: Story = {
  name: "Navy",
  args: { variante: "navy" },
};
