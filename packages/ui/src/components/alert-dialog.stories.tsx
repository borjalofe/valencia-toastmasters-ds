import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";

const STORY_LAYOUT = { display: "flex", gap: "0.75rem", alignItems: "center" };

const CONSECUENCIAS = [
  "La vacante pasa a la primera persona de la lista de espera.",
  "El correo de confirmación que te enviamos deja de ser válido.",
  "La reserva del café de la pausa se recalcula con una asistencia menos.",
];

type AlertDialogStoryArgs = {
  open: boolean;
  title: string;
  description: string;
};

/**
 * `key` sobre el `AlertDialog` reinicia el estado de Radix cuando cambia el
 * control `open`, y el botón "Siguiente parada" da al `Tab` posterior al cierre
 * una parada real donde caer: el diálogo no deja trampa de foco.
 */
function AlertDialogDemo({ args, children }: { args: AlertDialogStoryArgs; children?: ReactNode }) {
  const { open, title, description } = args;

  return (
    <div style={STORY_LAYOUT}>
      <AlertDialog key={open ? "abierto" : "cerrado"} defaultOpen={open}>
        <AlertDialogTrigger asChild>
          <Button>Dar de baja la inscripción</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <AlertDialogDescription>{description}</AlertDialogDescription>
          </AlertDialogHeader>
          {children}
          <AlertDialogFooter>
            <AlertDialogCancel>Conservar mi lugar</AlertDialogCancel>
            <AlertDialogAction>Dar de baja</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

/**
 * `AlertDialog` sobre `@radix-ui/react-alert-dialog` (M5-02). Confirma una
 * decisión antes de ejecutarla: el click en el telón no cierra y no hay botón
 * con `X`, así que hay que elegir entre la acción y cancelar. El foco inicial
 * queda en `AlertDialogCancel` y `Escape` equivale a cancelar. La acción usa la
 * variante `destructive` de `Button` (par `--destructive` y
 * `--destructive-foreground`) y el botón de cancelar usa `outline`.
 */
const meta = {
  title: "Overlays/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Diálogo de confirmación sobre @radix-ui/react-alert-dialog. El click en el telón no cierra y no hay botón de cierre con X: la decisión se toma con la acción o con el botón de cancelar. El foco inicial queda en AlertDialogCancel, Escape equivale a cancelar y al cerrar el foco vuelve al trigger. Radix escribe role=alertdialog, aria-labelledby desde el título y aria-describedby desde la descripción; aria-modal lo escribe el componente. La acción usa la variante destructive de Button, que enlaza --destructive y --destructive-foreground, y el botón de cancelar usa outline. El telón es --brand-scrim al nivel --z-modal (1050), igual que dialog.",
      },
    },
  },
  argTypes: {
    open: {
      control: "boolean",
      description:
        "Abre el diálogo al montar la story; después de montado, el estado lo maneja Radix y el trigger.",
    },
    title: {
      control: "text",
      description:
        "Texto de AlertDialogTitle: es la única fuente del nombre accesible que Radix escribe en aria-labelledby.",
    },
    description: {
      control: "text",
      description: "Texto de AlertDialogDescription, que Radix enlaza en aria-describedby.",
    },
  },
  args: {
    open: false,
    title: "¿Dar de baja la inscripción?",
    description: "La vacante se libera y no se puede recuperar desde esta pantalla.",
  },
  render: (args) => <AlertDialogDemo args={args} />,
} satisfies Meta<AlertDialogStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AccionDestructiva: Story = {
  args: {
    title: "¿Eliminás la cuenta del club?",
    description:
      "Se borran el historial de discursos y las evaluaciones recibidas. La acción no se puede deshacer.",
  },
  render: (args) => (
    <AlertDialogDemo args={args}>
      <ul className="list-disc pl-5 text-sm text-muted-foreground">
        {CONSECUENCIAS.map((consecuencia) => (
          <li key={consecuencia}>{consecuencia}</li>
        ))}
      </ul>
    </AlertDialogDemo>
  ),
};

export const ConDetalle: Story = {
  args: {
    open: true,
    title: "¿Confirmás el cambio de fecha?",
    description:
      "La sesión pasa del jueves al martes de la semana siguiente y hay que avisar a quienes reservaron lugar.",
  },
  render: (args) => (
    <AlertDialogDemo args={args}>
      <p className="text-sm">
        Si ya enviaste el correo de confirmación, hay que reenviarlo con la fecha nueva.
      </p>
    </AlertDialogDemo>
  ),
};
