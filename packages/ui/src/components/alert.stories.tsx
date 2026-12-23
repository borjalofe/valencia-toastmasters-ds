import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import type { ReactNode } from "react";

import { Alert, AlertDescription, AlertTitle } from "./alert";

type AlertStoryArgs = {
  variante: "info" | "success" | "warning" | "destructive";
  titulo: string;
  descripcion: string;
  conIcono: boolean;
};

const ICONOS: Record<AlertStoryArgs["variante"], { icono: ReactNode; etiqueta: string }> = {
  info: {
    icono: (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <circle cx="8" cy="8" r="7" />
      </svg>
    ),
    etiqueta: "Información",
  },
  success: {
    icono: (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <rect x="2" y="2" width="12" height="12" rx="2" />
      </svg>
    ),
    etiqueta: "Éxito",
  },
  warning: {
    icono: (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 1 15 14H1Z" />
      </svg>
    ),
    etiqueta: "Advertencia",
  },
  destructive: {
    icono: (
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M3 3h10v10H3Z" />
      </svg>
    ),
    etiqueta: "Error",
  },
};

/**
 * `Alert` en HTML plano, sin primitiva Radix. La variante decide el rol: sólo
 * `destructive` monta `role="alert"` porque interrumpe al lector de pantalla, y
 * `info`, `success` y `warning` montan `role="status"` para anunciarse sin
 * cortar. Cada variante aplica su pareja de tokens y el icono opcional exige
 * `iconLabel`, que se publica como `role="img"` con ese nombre.
 */
const meta = {
  title: "Components/Alert",
  parameters: {
    docs: {
      description: {
        component:
          'Aviso en HTML plano que deriva el rol de su variante: `destructive` usa `role="alert"` y las otras tres `role="status"`. La variante también fija la pareja de tokens (`info-surface`, `success-surface`, `warning` y `destructive` en borde y texto) y el icono opcional necesita `iconLabel` para anunciarse como imagen.',
      },
    },
  },
  args: {
    variante: "info",
    titulo: "Reunión confirmada",
    descripcion: "El club se reúne el jueves a las 19:00 en el aula 3.",
    conIcono: false,
  },
  argTypes: {
    variante: {
      control: "inline-radio",
      options: ["info", "success", "warning", "destructive"],
      description:
        'Severidad del aviso: fija la pareja de tokens y el rol, con `destructive` como único `role="alert"`.',
    },
    titulo: {
      control: "text",
      description: "Texto de `AlertTitle`, la línea que resume el aviso.",
    },
    descripcion: {
      control: "text",
      description: "Texto de `AlertDescription`, la explicación que sigue al título.",
    },
    conIcono: {
      control: "boolean",
      description:
        'Muestra el icono de la variante con `role="img"` y su nombre accesible en `aria-label`.',
    },
  },
  render: (args) => {
    const { icono, etiqueta } = ICONOS[args.variante];
    return args.conIcono ? (
      <Alert variant={args.variante} icon={icono} iconLabel={etiqueta} className="max-w-md">
        <AlertTitle>{args.titulo}</AlertTitle>
        <AlertDescription>{args.descripcion}</AlertDescription>
      </Alert>
    ) : (
      <Alert variant={args.variante} className="max-w-md">
        <AlertTitle>{args.titulo}</AlertTitle>
        <AlertDescription>{args.descripcion}</AlertDescription>
      </Alert>
    );
  },
} satisfies Meta<AlertStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Exito: Story = {
  name: "Éxito",
  args: {
    variante: "success",
    titulo: "Asistencia registrada",
    descripcion: "Tu nombre quedó anotado para la próxima reunión.",
  },
};

export const Advertencia: Story = {
  name: "Advertencia",
  args: {
    variante: "warning",
    titulo: "Falta confirmar el rol",
    descripcion: "Sin rol asignado no recibirás el guion de la reunión.",
  },
};

export const Destructivo: Story = {
  name: "Destructivo",
  args: {
    variante: "destructive",
    titulo: "No se pudo guardar",
    descripcion: "Revisá la conexión y probá de nuevo.",
  },
};

export const ConIcono: Story = {
  name: "Con icono",
  args: {
    variante: "info",
    conIcono: true,
  },
};
