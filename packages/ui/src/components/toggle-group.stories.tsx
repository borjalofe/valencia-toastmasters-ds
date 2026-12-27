import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "flex", gap: "0.75rem", alignItems: "center" };

const OPCIONES = [
  { valor: "negrita", etiqueta: "Negrita" },
  { valor: "cursiva", etiqueta: "Cursiva" },
  { valor: "subrayado", etiqueta: "Subrayado" },
] as const;

type ToggleGroupStoryArgs = {
  type: "single" | "multiple";
  variant: "default" | "outline";
  size: "sm" | "default" | "lg";
  spacing: number;
  disabled: boolean;
  "aria-label": string;
};

/**
 * `key` reinicia el estado de Radix cuando cambia cualquier control, y el
 * botón "Aplicar" da a `Tab` una parada siguiente para comprobar que el grupo
 * se recorre en una sola parada.
 */
function ToggleGroupDemo(args: ToggleGroupStoryArgs) {
  const { type, variant, size, spacing, disabled } = args;
  const label = args["aria-label"];

  if (type === "single") {
    return (
      <div style={STORY_LAYOUT}>
        <ToggleGroup
          key={JSON.stringify(args)}
          type="single"
          variant={variant}
          size={size}
          spacing={spacing}
          disabled={disabled}
          aria-label={label}
          defaultValue="negrita"
        >
          {OPCIONES.map((opcion) => (
            <ToggleGroupItem key={opcion.valor} value={opcion.valor}>
              {opcion.etiqueta}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Button variant="tertiary">Aplicar</Button>
      </div>
    );
  }

  return (
    <div style={STORY_LAYOUT}>
      <ToggleGroup
        key={JSON.stringify(args)}
        type="multiple"
        variant={variant}
        size={size}
        spacing={spacing}
        disabled={disabled}
        aria-label={label}
        defaultValue={["negrita"]}
      >
        {OPCIONES.map((opcion) => (
          <ToggleGroupItem key={opcion.valor} value={opcion.valor}>
            {opcion.etiqueta}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Button variant="tertiary">Aplicar</Button>
    </div>
  );
}

/**
 * `ToggleGroup` sobre `@radix-ui/react-toggle-group`. `type="single"` mantiene
 * un solo ítem pulsado y un segundo click sobre el mismo lo limpia; `type="multiple"`
 * devuelve un array con todos los ítems pulsados. Radix es dueño del roving
 * tabindex: el grupo es una sola parada de `Tab`, las flechas mueven el foco y
 * `Enter` o `Space` alternan el ítem enfocado. Con `spacing` 0 los ítems se
 * unen y sólo los extremos conservan `--radius-md`; con un valor mayor se
 * separan y cada ítem conserva sus cuatro radios.
 */
const meta = {
  title: "Forms/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'Grupo de botones con estado pulsado. `type="single"` selecciona como mucho un ítem y un segundo click sobre el activo lo deselecciona; `type="multiple"` acumula los ítems pulsados en un array. El roving tabindex lo lleva Radix: el grupo es una sola parada de Tab, las flechas mueven el foco y Enter o Space alternan el ítem enfocado. Con `spacing` 0 los ítems se unen y sólo los extremos conservan `--radius-md`; con un valor mayor se separan y cada ítem conserva los cuatro radios. El grupo exige `aria-label` en el tipo.',
      },
    },
  },
  argTypes: {
    type: {
      control: "select",
      options: ["single", "multiple"],
      description:
        "Modo de selección: single mantiene un único ítem pulsado y multiple acumula varios.",
    },
    variant: {
      control: "select",
      options: ["default", "outline"],
      description: "Apariencia heredada de toggleVariants: texto plano o con borde de entrada.",
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
      description: "Tamaño heredado de toggleVariants: cambia el padding y el texto, no la altura.",
    },
    spacing: {
      control: "number",
      description:
        "Separación en píxeles entre ítems; en 0 se unen y sólo los extremos conservan el radio.",
    },
    disabled: {
      control: "boolean",
      description: "Deshabilita el grupo y todos sus ítems con --muted y --muted-foreground.",
    },
    "aria-label": {
      control: "text",
      description: "Nombre accesible obligatorio del grupo con role=group.",
    },
  },
  args: {
    type: "single",
    variant: "default",
    size: "default",
    spacing: 0,
    disabled: false,
    "aria-label": "Formato de texto",
  },
  render: (args) => <ToggleGroupDemo {...args} />,
} satisfies Meta<ToggleGroupStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Simple: Story = {};

export const Multiple: Story = {
  args: { type: "multiple" },
};

export const Unido: Story = {
  args: { spacing: 0 },
};

export const Deshabilitado: Story = {
  args: { disabled: true },
};
