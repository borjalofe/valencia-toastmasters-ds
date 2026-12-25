import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StatBlock } from "./stat-block";

const THREE_STATS = [
  { value: "+12.000", label: "Discursos evaluados con feedback individual" },
  { value: "120", label: "Socios y socias activos en Valencia" },
  { value: "8", label: "Concursos anuales de oratoria y evaluación" },
];

const meta = {
  title: "Blocks/Stat block",
  component: StatBlock,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Bloque de cifras sobre Card: grilla de una a tres columnas, cada celda con filete superior en --primary, cifra en --text-7xl con --font-display y etiqueta en --text-sm con --tracking-wide. Alinea a la izquierda (stat-block-l) o a la derecha (stat-block-r); con variant navy la superficie y la tinta vienen de Card.",
      },
    },
  },
  argTypes: {
    stats: {
      description: "Celdas del bloque: cada una con su cifra como texto literal y su etiqueta.",
    },
    align: {
      control: "inline-radio",
      options: ["left", "right"],
      description: "Alineación del texto de las celdas: left pinta text-left y right text-right.",
    },
    variant: {
      control: "inline-radio",
      options: ["default", "navy"],
      description:
        "Variante de Card que pone el fondo: default o navy con --info y --info-foreground.",
    },
  },
  args: {
    stats: THREE_STATS,
    align: "left",
  },
} satisfies Meta<typeof StatBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Tres cifras",
};

export const DosCifras: Story = {
  name: "Dos cifras",
  args: {
    stats: THREE_STATS.slice(0, 2),
  },
};

export const UnaCifra: Story = {
  name: "Una cifra",
  args: {
    stats: THREE_STATS.slice(0, 1),
  },
};

export const Navy: Story = {
  name: "Navy",
  args: {
    variant: "navy",
  },
};
