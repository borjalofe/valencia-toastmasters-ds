import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ReactNode } from "react";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  type DialogContentSize,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Input } from "./input";
import { Label } from "./label";

const STORY_LAYOUT = { display: "flex", gap: "0.75rem", alignItems: "center" };

/** Texto largo y estable: cada párrafo es único, así que sirve de `key`. */
const PARRAFOS = [
  "Los discursos preparados duran entre cinco y siete minutos y se evalúan con el formulario del club, que marca claridad, estructura y lenguaje corporal.",
  "El discurso improvisado abre la sesión con dos minutos y medio de tema sorpresa, sin material de apoyo ni preparación previa.",
  "La evaluación individual la hace una persona del club que no compitió en la ronda y entrega dos puntos a mejorar y uno a destacar.",
  "El cronometraje muestra verde, amarillo y rojo: el amarillo avisa que quedan dos minutos y el rojo que queda medio.",
  "La gramática se ocupa de las muletillas y de las frases repetidas a lo largo de la noche, siempre en tono constructivo.",
  "El discurso de bienvenida abre la reunión, presenta a las autoridades y explica el propósito de la sesión a quienes visitan.",
  "La evaluación general resume lo que pasó, sin repetir las evaluaciones individuales y con un cierre pensado para la próxima reunión.",
  "Las sillas se ordenan al terminar, se apagan las luces y se avisa a la siguiente comisión de la mesa de entrada.",
];

type DialogStoryArgs = {
  open: boolean;
  size: DialogContentSize;
  showCloseButton: boolean;
};

/**
 * `key` sobre el `Dialog` reinicia el estado de Radix cuando cambia el control
 * `open`, y el botón "Siguiente parada" da al `Tab` posterior al cierre una
 * parada real donde caer.
 */
function DialogDemo({ args, children }: { args: DialogStoryArgs; children: ReactNode }) {
  const { open, size, showCloseButton } = args;

  return (
    <div style={STORY_LAYOUT}>
      <Dialog key={open ? "abierto" : "cerrado"} defaultOpen={open}>
        <DialogTrigger asChild>
          <Button>Abrir diálogo</Button>
        </DialogTrigger>
        <DialogContent size={size} showCloseButton={showCloseButton}>
          {children}
        </DialogContent>
      </Dialog>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

/**
 * `Dialog` sobre `@radix-ui/react-dialog` (M5-01). Monta el contenido en un
 * portal, atrapa el foco dentro y lo devuelve al trigger al cerrar; `Escape` y
 * el click en el telón cierran, el click adentro no. `DialogTitle` es la única
 * fuente del nombre accesible y por eso es obligatorio en el tipo; `size` va de
 * `sm` a `full` y `showCloseButton` agrega el botón de cierre con su texto
 * `Cerrar` sólo para lectores de pantalla.
 */
const meta = {
  title: "Overlays/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Modal sobre @radix-ui/react-dialog. El contenido se monta en un portal con el telón --brand-scrim y ambos al mismo nivel --z-modal (1050). Radix atrapa el foco, lo deja en el primer elemento enfocable al abrir y lo devuelve al trigger al cerrar; Escape, el botón de cierre y el click en el telón cierran, el click adentro no. DialogTitle es obligatorio en el tipo porque alimenta aria-labelledby, y DialogDescription alimenta aria-describedby. size cambia el ancho (sm, default, lg, full) y showCloseButton agrega el botón con el texto Cerrar sólo para lectores de pantalla.",
      },
    },
  },
  argTypes: {
    open: {
      control: "boolean",
      description:
        "Abre el diálogo al montar la story; después de montado, el estado lo maneja Radix y el trigger.",
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg", "full"],
      description:
        "Ancho máximo del contenido: sm, default, lg o full, que ocupa toda la ventana y quita el radio.",
    },
    showCloseButton: {
      control: "boolean",
      description:
        "Dibuja el botón de cierre con icono X y texto Cerrar sólo para lectores de pantalla; true por defecto.",
    },
  },
  args: {
    open: false,
    size: "default",
    showCloseButton: true,
  },
  render: (args) => (
    <DialogDemo args={args}>
      <DialogHeader>
        <DialogTitle>Reservá tu lugar</DialogTitle>
        <DialogDescription>Confirmá tu asistencia al encuentro del jueves.</DialogDescription>
      </DialogHeader>
      <div style={STORY_LAYOUT}>
        <Button>Confirmar</Button>
        <a className="text-sm underline" href="#detalles">
          Ver detalles del encuentro
        </a>
      </div>
    </DialogDemo>
  ),
} satisfies Meta<DialogStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Confirmacion: Story = {
  args: { size: "sm" },
  render: (args) => (
    <DialogDemo args={args}>
      <DialogHeader>
        <DialogTitle>¿Cancelás tu asistencia?</DialogTitle>
        <DialogDescription>
          Tu lugar queda libre para otra persona de la lista de espera.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline">Volver</Button>
        </DialogClose>
        <Button variant="destructive">Cancelar asistencia</Button>
      </DialogFooter>
    </DialogDemo>
  ),
};

export const Largo: Story = {
  args: { size: "lg" },
  render: (args) => (
    <DialogDemo args={args}>
      <DialogHeader>
        <DialogTitle>Reglamento del encuentro</DialogTitle>
        <DialogDescription>Las reglas que aplican a las sesiones del club.</DialogDescription>
      </DialogHeader>
      <div className="flex flex-col gap-3 text-sm">
        {PARRAFOS.map((parrafo) => (
          <p key={parrafo}>{parrafo}</p>
        ))}
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button>Entendido</Button>
        </DialogClose>
      </DialogFooter>
    </DialogDemo>
  ),
};

export const ConFormulario: Story = {
  args: { size: "default" },
  render: (args) => (
    <DialogDemo args={args}>
      <DialogHeader>
        <DialogTitle>Anotate en la lista</DialogTitle>
        <DialogDescription>
          Dejá tu correo para recibir la confirmación del lugar.
        </DialogDescription>
      </DialogHeader>
      <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
        <Label htmlFor="dialog-correo">Correo electrónico</Label>
        <Input id="dialog-correo" type="email" placeholder="nombre@ejemplo.com" />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" type="button">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="submit">Enviar</Button>
        </DialogFooter>
      </form>
    </DialogDemo>
  ),
};
