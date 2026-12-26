import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Label } from "./label";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "./native-select";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.375rem", width: "20rem" };

const FRUTAS = [
  { value: "manzana", label: "Manzana" },
  { value: "banana", label: "Banana" },
  { value: "durazno", label: "Durazno" },
];

const FRUTAS_CITRICOS = [
  { value: "limon", label: "Limón" },
  { value: "naranja", label: "Naranja" },
];

const FRUTAS_TROPICALES = [
  { value: "mango", label: "Mango" },
  { value: "palta", label: "Palta" },
];

const SELECT_ID = "native-select-fruta";
const SELECT_NAME = "fruta";

type DemoArgs = {
  name: string;
  disabled: boolean;
  invalid: boolean;
};

function NativeSelectDemo({ name, disabled, invalid }: DemoArgs) {
  return (
    <div style={STORY_LAYOUT}>
      <Label htmlFor={SELECT_ID}>Fruta</Label>
      <NativeSelect
        id={SELECT_ID}
        name={name}
        defaultValue="manzana"
        disabled={disabled}
        aria-invalid={invalid || undefined}
      >
        {FRUTAS.map((fruta) => (
          <NativeSelectOption key={fruta.value} value={fruta.value}>
            {fruta.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <p className="text-muted-foreground text-sm">Elegí una fruta para el pedido.</p>
      <button
        type="button"
        className="justify-self-start rounded-md border border-input bg-background px-3 py-1.5 text-sm"
      >
        Confirmar
      </button>
    </div>
  );
}

function NativeSelectGroupDemo() {
  return (
    <div style={STORY_LAYOUT}>
      <Label htmlFor={SELECT_ID}>Fruta</Label>
      <NativeSelect id={SELECT_ID} name={SELECT_NAME} defaultValue="limon">
        <NativeSelectOptGroup label="Cítricos">
          {FRUTAS_CITRICOS.map((fruta) => (
            <NativeSelectOption key={fruta.value} value={fruta.value}>
              {fruta.label}
            </NativeSelectOption>
          ))}
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Tropicales">
          {FRUTAS_TROPICALES.map((fruta) => (
            <NativeSelectOption key={fruta.value} value={fruta.value}>
              {fruta.label}
            </NativeSelectOption>
          ))}
        </NativeSelectOptGroup>
      </NativeSelect>
      <p className="text-muted-foreground text-sm">
        Dos grupos de opciones con el `optgroup` nativo.
      </p>
      <button
        type="button"
        className="justify-self-start rounded-md border border-input bg-background px-3 py-1.5 text-sm"
      >
        Confirmar
      </button>
    </div>
  );
}

const meta = {
  title: "Forms/NativeSelect",
  component: NativeSelectDemo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'Select nativo que envuelve un `<select>` real con `appearance-none`. Usalo cuando el formulario tiene que funcionar sin JavaScript, cuando la lista es larga en móvil o cuando querés el teclado y el anuncio del sistema: el contrato de interacción es el del `<select>` y no hay `onKeyDown`, typeahead ni búsqueda propios. Usá `select` de M2 cuando las opciones tienen que verse y comportarse como parte del sistema dentro de la página: la lista de `native-select` la dibuja el sistema operativo, así que el popup no consume `--popover` ni `--accent`. El chevron es un ícono de `lucide-react` con `aria-hidden="true"` y `pointer-events-none`, y el borde, el fondo, el anillo de foco, el estado inválido y el deshabilitado viven en el envoltorio. Tokens: `--input`, `--background`, `--ring` con offset de 2 px, `--destructive`, `--muted` y `--muted-foreground`.',
      },
    },
  },
  argTypes: {
    name: {
      control: { type: "text" },
      description: "Nombre del campo que viaja con el formulario. Es el `name` del `<select>`.",
      table: { defaultValue: { summary: SELECT_NAME } },
    },
    disabled: {
      control: { type: "boolean" },
      description:
        "Deshabilita el control: el envoltorio toma `--muted` y `--muted-foreground` y el `<select>` no acepta cambios.",
      table: { defaultValue: { summary: "false" } },
    },
    invalid: {
      control: { type: "boolean" },
      description:
        'Pone `aria-invalid="true"` en el `<select>`, deja `data-invalid` en la raíz y pinta el borde con `--destructive`.',
      table: { defaultValue: { summary: "false" } },
    },
  },
  args: {
    name: SELECT_NAME,
    disabled: false,
    invalid: false,
  },
  render: (args) => <NativeSelectDemo key={JSON.stringify(args)} {...args} />,
} satisfies Meta<typeof NativeSelectDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Fruta elegida entre tres opciones, con el valor por defecto visible. */
export const Default: Story = {};

/** Mismo campo deshabilitado: el envoltorio toma `--muted` y el texto `--muted-foreground`. */
export const Deshabilitado: Story = {
  args: { disabled: true },
};

/** Campo con `aria-invalid="true"`: `data-invalid` en la raíz y borde `--destructive`. */
export const Invalido: Story = {
  args: { invalid: true },
};

/** Opciones agrupadas con `NativeSelectOptGroup`, que rinde el `<optgroup>` nativo. */
export const ConGrupo: Story = {
  render: () => <NativeSelectGroupDemo />,
};
