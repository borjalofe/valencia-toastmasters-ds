import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { CSSProperties } from "react";
import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu";

// El trigger va centrado: con `side="left"` o `side="right"` hay lugar de
// sobra a ambos lados y floating-ui no tiene que invertir el lado.
const STORY_LAYOUT: CSSProperties = {
  display: "flex",
  gap: "0.75rem",
  alignItems: "center",
  justifyContent: "center",
};

type DropdownMenuStoryArgs = {
  defaultOpen: boolean;
  modal: boolean;
  side: "top" | "right" | "bottom" | "left";
  align: "start" | "center" | "end";
  sideOffset: number;
  collisionPadding: number;
  inset: boolean;
  variant: "default" | "destructive";
};

function clave(args: DropdownMenuStoryArgs, prefijo: string) {
  return `${prefijo}-${args.modal}-${args.defaultOpen}-${args.side}-${args.align}-${args.sideOffset}-${args.collisionPadding}-${args.inset}-${args.variant}`;
}

/** `key` sobre la raíz reinicia el estado de Radix cuando cambian los controles. */
function MenuDemo({ args }: { args: DropdownMenuStoryArgs }) {
  const { defaultOpen, modal, side, align, sideOffset, collisionPadding, inset } = args;

  return (
    <div style={STORY_LAYOUT}>
      <DropdownMenu key={clave(args, "menu")} defaultOpen={defaultOpen} modal={modal}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Acciones de la reunión</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
        >
          <DropdownMenuLabel inset={inset}>Reunión del martes</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem inset={inset}>
              Editar
              <DropdownMenuShortcut>Ctrl+E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem inset={inset}>Duplicar</DropdownMenuItem>
            <DropdownMenuItem inset={inset} disabled>
              Archivar
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem inset={inset}>Eliminar</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

function SubmenuDemo({ args }: { args: DropdownMenuStoryArgs }) {
  const { defaultOpen, modal, side, align, sideOffset, collisionPadding, inset } = args;

  return (
    <div style={STORY_LAYOUT}>
      <DropdownMenu key={clave(args, "submenu")} defaultOpen={defaultOpen} modal={modal}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Compartir acta</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
        >
          <DropdownMenuItem inset={inset}>Abrir acta</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger inset={inset}>Enviar a</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Por correo</DropdownMenuItem>
              <DropdownMenuItem>Por enlace</DropdownMenuItem>
              <DropdownMenuItem>Copiar enlace</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

function CasillasDemo({ args }: { args: DropdownMenuStoryArgs }) {
  const { defaultOpen, modal, side, align, sideOffset, collisionPadding, inset } = args;

  return (
    <div style={STORY_LAYOUT}>
      <DropdownMenu key={clave(args, "casillas")} defaultOpen={defaultOpen} modal={modal}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Columnas visibles</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
        >
          <DropdownMenuLabel inset={inset}>Agenda</DropdownMenuLabel>
          <DropdownMenuCheckboxItem defaultChecked>Orador</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem defaultChecked={false}>Cronometrista</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Evaluaciones</DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

function RadiogrupoDemo({ args }: { args: DropdownMenuStoryArgs }) {
  const { defaultOpen, modal, side, align, sideOffset, collisionPadding, inset } = args;

  return (
    <div style={STORY_LAYOUT}>
      <DropdownMenu key={clave(args, "radiogrupo")} defaultOpen={defaultOpen} modal={modal}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Periodicidad</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
        >
          <DropdownMenuLabel inset={inset}>Avisar por correo</DropdownMenuLabel>
          <DropdownMenuRadioGroup defaultValue="semanal">
            <DropdownMenuRadioItem value="diaria">Diaria</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="semanal">Semanal</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="mensual">Mensual</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

function DestructivoDemo({ args }: { args: DropdownMenuStoryArgs }) {
  const { defaultOpen, modal, side, align, sideOffset, collisionPadding, inset, variant } = args;

  return (
    <div style={STORY_LAYOUT}>
      <DropdownMenu key={clave(args, "destructivo")} defaultOpen={defaultOpen} modal={modal}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Acciones de la reunión</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={collisionPadding}
        >
          <DropdownMenuItem inset={inset}>Editar</DropdownMenuItem>
          <DropdownMenuItem inset={inset}>Duplicar</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant={variant} inset={inset}>
            Eliminar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

/**
 * `DropdownMenu` sobre `@radix-ui/react-dropdown-menu` (M5-08). El teclado es
 * de Radix: `Enter`, `Space` y `ArrowDown` abren el menú con el foco en el
 * primer ítem; `ArrowUp` y `ArrowDown` recorren en ciclo con `loop` activado;
 * `Home` y `End` van al primero y al último; el typeahead salta al ítem que
 * empieza con la letra tecleada; `ArrowRight` abre el submenú y `ArrowLeft`
 * vuelve al ítem padre; `Enter` y `Space` activan; `Escape` cierra y devuelve
 * el foco al trigger; `Tab` cierra el menú sin trampa de foco. La variante
 * `destructive` de `DropdownMenuItem` enlaza `--destructive` con
 * `--destructive-foreground` y se usa para acciones que borran datos.
 */
const meta = {
  title: "Overlays/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Menú de acciones sobre @radix-ui/react-dropdown-menu. Se abre con Enter, con Space, con ArrowDown o con el puntero, y el foco entra en el primer ítem. ArrowUp y ArrowDown recorren los ítems en ciclo (loop activado), Home y End van al primero y al último, el typeahead salta al ítem que empieza con la letra tecleada, ArrowRight abre el submenú con el foco en su primer ítem y ArrowLeft vuelve al padre, Enter y Space activan el ítem enfocado, Escape cierra y devuelve el foco al trigger, y Tab cierra el menú sin trampa de foco. La superficie usa --popover con --popover-foreground, borde --border, --radius-lg, --shadow-list-hover y la capa --z-dropdown (1000); el ítem resaltado usa --accent con --accent-foreground, y las etiquetas de grupo, los atajos y los ítems deshabilitados usan --muted-foreground. DropdownMenuItem acepta variant (default o destructive, que enlaza --destructive con --destructive-foreground) e inset para alinear el texto con los ítems que llevan indicador. Marcar una casilla o elegir una opción del radiogrupo no cierra el menú; activar un ítem de acción sí lo cierra. No es un select ni un combobox: el menú elige entre acciones y no filtra texto.",
      },
    },
  },
  argTypes: {
    defaultOpen: {
      control: "boolean",
      description:
        "Abre el menú al montar la story; después de montado, el estado lo maneja Radix y el trigger.",
    },
    modal: {
      control: "boolean",
      description:
        "En true (por defecto) Radix oculta el resto de la página con aria-hidden mientras el menú está abierto, como en un diálogo modal; en false el resto queda expuesto a lectores de pantalla.",
    },
    side: {
      control: "select",
      options: ["top", "right", "bottom", "left"],
      description:
        "Lado del trigger al que se ancla el contenido y que Radix escribe en data-side.",
    },
    align: {
      control: "select",
      options: ["start", "center", "end"],
      description: "Alineación del contenido respecto del trigger; por defecto start.",
    },
    sideOffset: {
      control: "number",
      description: "Separación en píxeles entre el trigger y el contenido; por defecto 4.",
    },
    collisionPadding: {
      control: "number",
      description:
        "Margen mínimo en píxeles contra los bordes del viewport antes de correr el contenido; por defecto 8.",
    },
    inset: {
      control: "boolean",
      description:
        "Agrega sangría izquierda para alinear el texto con los ítems que llevan indicador; por defecto false.",
    },
    variant: {
      control: "select",
      options: ["default", "destructive"],
      description:
        "Variante del ítem: default usa --accent en el resaltado y destructive enlaza --destructive con --destructive-foreground.",
    },
  },
  args: {
    defaultOpen: false,
    modal: true,
    side: "bottom",
    align: "start",
    sideOffset: 4,
    collisionPadding: 8,
    inset: false,
    variant: "default",
  },
  render: (args) => <MenuDemo args={args} />,
} satisfies Meta<DropdownMenuStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ConSubmenu: Story = {
  render: (args) => <SubmenuDemo args={args} />,
};

export const ConCasillas: Story = {
  render: (args) => <CasillasDemo args={args} />,
};

export const ConRadiogrupo: Story = {
  render: (args) => <RadiogrupoDemo args={args} />,
};

export const Destructivo: Story = {
  args: {
    variant: "destructive",
  },
  render: (args) => <DestructivoDemo args={args} />,
};
