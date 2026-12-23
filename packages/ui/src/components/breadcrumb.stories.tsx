import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";

type BreadcrumbStoryArgs = {
  etiqueta: string;
  seccion: string;
  actual: string;
};

/**
 * `Breadcrumb` en HTML plano, sin primitiva Radix: `nav > ol > li`. El último
 * ítem es un `span` con `aria-current="page"`, nunca un enlace, y el separador
 * es un `li` con `role="presentation"` y `aria-hidden="true"`, así que queda
 * fuera del árbol accesible. Los enlaces leen `--link`, `--link-visited` y
 * `--link-hover`.
 */
const meta = {
  title: "Components/Breadcrumb",
  parameters: {
    docs: {
      description: {
        component:
          'Migas de pan en HTML plano, sin Radix: `nav > ol > li`. El `nav` exige `aria-label` o `aria-labelledby`. El ítem actual es un `span` con `aria-current="page"` y no recibe foco ni enlace; el separador es un `li` con `role="presentation"` y `aria-hidden="true"`. Los enlaces usan `--link`, `--link-visited` y `--link-hover`. No calcula la ruta ni esconde migas: recibe los ítems ya armados.',
      },
    },
  },
  args: {
    etiqueta: "Ruta de navegación",
    seccion: "Actividades",
    actual: "Reuniones",
  },
  argTypes: {
    etiqueta: {
      control: "text",
      description:
        "Valor de `aria-label` del `nav`: nombra a la región de navegación para quien usa lector de pantalla. Tiene que distinguirla de otras regiones de navegación de la página.",
    },
    seccion: {
      control: "text",
      description: "Texto del enlace intermedio, que apunta a la sección contenedora.",
    },
    actual: {
      control: "text",
      description: 'Texto del último ítem, que se renderiza como `span` con `aria-current="page"`.',
    },
  },
  render: (args) => (
    <Breadcrumb aria-label={args.etiqueta}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/actividades">{args.seccion}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{args.actual}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
} satisfies Meta<BreadcrumbStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ConEtiquetaPropia: Story = {
  name: "Con etiqueta propia",
  args: {
    etiqueta: "Migas de la sección Actividades",
    seccion: "Actividades",
    actual: "Reunión de marzo",
  },
};
