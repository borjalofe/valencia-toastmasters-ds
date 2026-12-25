import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteHeader, type SiteHeaderProps } from "./site-header";

const ITEMS: SiteHeaderProps["items"] = [
  { href: "/", label: "Inicio" },
  {
    href: "/la-reunion",
    label: "La reunión",
    children: [
      { href: "/la-reunion/roles", label: "Roles" },
      { href: "/la-reunion/calendario", label: "Calendario" },
    ],
  },
  { href: "/como-asistir", label: "Cómo asistir" },
  { href: "/contacto", label: "Contacto" },
];

const meta = {
  title: "Blocks/Site header",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Cabecera de marca en `<header>` (`banner`): barra `--brand-maroon-600` con gradiente `--brand-maroon-400`→`--brand-maroon-700`, ancho `--container-nav`, sticky con `--z-sticky` y alto `--site-header-height`. La navegación `Principal` abre cada submenú con click, `Enter`, `Space`, `ArrowDown`, `ArrowUp`, `Home`, `End` y lo cierra con `Esc` devolviendo el foco al botón; nunca por hover, y el disclosure enlaza su panel con `aria-controls`. El disclosure móvil es independiente del escritorio: su botón también enlaza `aria-controls` con el `id` del panel, se abre con click, `Enter`, `Space` o `ArrowDown` y se cierra con `Esc` devolviendo el foco al botón. El buscador es un `Input` de tipo `search` con nombre accesible `Buscar` más un `Button` de envío. Los enlaces y el botón móvil pintan su anillo de foco en `--brand-surface-0` porque viven sobre el marrón; el buscador, sobre superficie clara, conserva el anillo de página.",
      },
    },
  },
  argTypes: {
    siteName: {
      control: "text",
      description: "Nombre del sitio que muestra el enlace de marca.",
    },
    items: {
      control: "object",
      description:
        "Entradas de la navegación. Una entrada con `children` se convierte en disclosure con submenú; sin `children` es un enlace simple.",
    },
    homeHref: {
      control: "text",
      description: "Destino del enlace de marca.",
    },
    navLabel: {
      control: "text",
      description: "Nombre accesible del `nav` de escritorio; por defecto `Principal`.",
    },
    searchLabel: {
      control: "text",
      description:
        "Nombre accesible compartido por el landmark de búsqueda y el `searchbox`; por defecto `Buscar`.",
    },
    menuLabel: {
      control: "text",
      description: "Nombre accesible del botón del disclosure móvil; por defecto `Menú`.",
    },
    searchButtonLabel: {
      control: "text",
      description: "Texto del botón que envía la búsqueda.",
    },
    searchPlaceholder: {
      control: "text",
      description: "Placeholder del campo de búsqueda.",
    },
    onSearch: {
      control: false,
      description: "Se llama con la consulta cuando se envía el formulario de búsqueda.",
    },
    className: {
      control: "text",
      description: "Clases extra para el `<header>`.",
    },
  },
  render: (args) => <SiteHeader {...args} />,
} satisfies Meta<SiteHeaderProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    siteName: "Valencia Toastmasters",
    items: ITEMS,
    homeHref: "/",
  },
};
