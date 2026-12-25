import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SectionMenu, type SectionMenuProps } from "./section-menu";

const TRES_ITEMS: SectionMenuProps["items"] = [
  { href: "#sobre-la-reunion", label: "Sobre la reunión" },
  { href: "#roles", label: "Roles" },
  { href: "#calendario", label: "Calendario" },
];

const SEIS_ITEMS: SectionMenuProps["items"] = [
  { href: "#sobre-la-reunion", label: "Sobre la reunión" },
  { href: "#roles", label: "Roles" },
  { href: "#calendario", label: "Calendario" },
  { href: "#como-asistir", label: "Cómo asistir" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#preguntas-frecuentes", label: "Preguntas frecuentes" },
];

type SectionMenuStoryArgs = Pick<SectionMenuProps, "items" | "activeHref" | "navLabel">;

/**
 * Menú de secciones de una misma página. Son enlaces, no pestañas ni paneles:
 * la sección activa llega por `activeHref` y no hay scrollspy que la calcule.
 * La fila usa `--brand-surface-100`, el activo se anuncia con
 * `aria-current="page"` y un filete `--primary`, y en móvil el contenedor
 * desplaza en horizontal con un degradado de corte.
 */
const meta = {
  title: "Blocks/Section menu",
  parameters: {
    docs: {
      description: {
        component:
          'Menú de secciones de una misma página en HTML plano, sin Radix. `nav > ul > li > a`: no es `tabs` (no hay paneles ni `aria-controls`) ni `navigation-menu` (no hay submenús ni expansión), porque todos los ítems son enlaces. La sección activa entra por `activeHref` y se anuncia con `aria-current="page"`; con `activeHref` fuera de `items`, ningún ítem queda activo. La fila usa `--brand-surface-100`, el activo lleva filete `--primary` y el contenedor usa `overflow-x-auto` con un degradado de corte en móvil. `navLabel` es obligatorio y nombra el `nav`.',
      },
    },
  },
  argTypes: {
    items: {
      control: "object",
      description: "Lista de secciones: cada ítem trae su `href` y la etiqueta visible del enlace.",
    },
    activeHref: {
      control: "text",
      description:
        '`href` de la sección activa. Se compara con `items` y marca ese enlace con `aria-current="page"`; si no coincide con ninguno, no marca ninguno.',
    },
    navLabel: {
      control: "text",
      description: "Nombre accesible del `nav` que agrupa los enlaces; se anuncia como landmark.",
    },
  },
  render: (args) => <SectionMenu {...args} />,
} satisfies Meta<SectionMenuStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: TRES_ITEMS,
    activeHref: "#roles",
    navLabel: "Secciones de la página",
  },
};

export const SeisItems: Story = {
  name: "Seis ítems",
  args: {
    items: SEIS_ITEMS,
    activeHref: "#como-asistir",
    navLabel: "Secciones de la página",
  },
};
