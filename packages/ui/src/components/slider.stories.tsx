import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Slider, SliderRange, SliderThumb, SliderTrack } from "./slider";

const percent = (value: number) => `${value} %`;

const STORY_LAYOUT = { display: "grid", gap: "0.75rem", justifyItems: "start", width: "18rem" };

type SliderArgs = {
  min: number;
  max: number;
  step: number;
  orientation: "horizontal" | "vertical";
  disabled: boolean;
  formatValue?: (value: number) => string;
  range?: boolean;
};

function SliderDemo(args: SliderArgs) {
  const { range, formatValue, ...slider } = args;
  const [single, setSingle] = useState([40]);
  const [pair, setPair] = useState([25, 75]);

  return (
    <div style={STORY_LAYOUT}>
      {range ? (
        <Slider {...slider} formatValue={formatValue} value={pair} onValueChange={setPair}>
          <SliderTrack>
            <SliderRange />
          </SliderTrack>
          <SliderThumb aria-label="Volumen mínimo" />
          <SliderThumb aria-label="Volumen máximo" />
        </Slider>
      ) : (
        <Slider {...slider} formatValue={formatValue} value={single} onValueChange={setSingle}>
          <SliderTrack>
            <SliderRange />
          </SliderTrack>
          <SliderThumb aria-label="Volumen" />
        </Slider>
      )}
      <button type="button" className="text-foreground text-sm underline">
        Aplicar
      </button>
    </div>
  );
}

const meta = {
  title: "Forms/Slider",
  component: SliderDemo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Deslizador con una o dos manijas. La manija dibuja un círculo de 20 px dentro de un área táctil de 44 px: el objetivo al tocar o arrastrar mide 44 px y no depende del tamaño dibujado. El riel lee --muted, el rango --primary, la manija borde --primary con fondo --background y el foco --ring; deshabilitado usa --muted y --muted-foreground. Pasá formatValue cuando el número solo no alcance, por ejemplo para anunciar «40 %» con aria-valuetext; sin formatValue el lector anuncia el número. Las teclas de flecha, Home, End, PageUp y PageDown las maneja Radix.",
      },
    },
  },
  argTypes: {
    min: { control: "number", description: "Valor mínimo del rango." },
    max: { control: "number", description: "Valor máximo del rango." },
    step: { control: "number", description: "Paso de cada tecla de flecha o de página." },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Eje por el que se desplaza la manija.",
    },
    disabled: { control: "boolean", description: "Deshabilita las manijas y las teclas." },
    formatValue: {
      control: false,
      description:
        "Convierte el número en el texto que anuncia aria-valuetext, por ejemplo `(valor) => `${valor} %``.",
    },
    range: {
      control: "boolean",
      description: "Muestra dos manijas con nombre accesible distinto.",
    },
  },
  args: {
    min: 0,
    max: 100,
    step: 1,
    orientation: "horizontal",
    disabled: false,
    range: false,
  },
  render: (args) => <SliderDemo key={JSON.stringify(args)} {...args} />,
} satisfies Meta<SliderArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Rango: Story = {
  args: { range: true, formatValue: percent },
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
};

export const Deshabilitado: Story = {
  args: { disabled: true },
};
