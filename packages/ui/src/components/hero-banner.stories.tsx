import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeroBanner, type HeroBannerProps } from "./hero-banner";

/** Inline SVG placeholder, so the block ships without image binaries. */
const IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='630'%3E%3Crect width='1200' height='630' fill='dimgray'/%3E%3Crect x='120' y='160' width='960' height='310' fill='darkgray'/%3E%3C/svg%3E";

const meta = {
  title: "Blocks/Hero banner",
  component: HeroBanner,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Bloque hero estático: un solo slide, sin carrusel ni autoplay. Con `imageSrc` la imagen queda bajo `--brand-scrim` (negro al 50 %) y la copia pasa a `--brand-surface-0`; sin imagen el fondo es `--primary` con `--primary-foreground`. La referencia de diseño anota el scrim con `--brand-navy-600` a 13.80:1 de contraste (scrim, `--brand-navy-600` a 13.80:1). El titular es el `h1` de la página en `--text-7xl` con `--leading-tight`, el párrafo va en `--text-lg`, y el CTA es un `Button` `tertiary` en píldora (`--radius-pill`, `min-h-11`, `whitespace-nowrap`) que solo se renderiza cuando hay `ctaLabel` y `ctaHref`.",
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "Titular del bloque. Se renderiza como el `h1` de la página.",
    },
    paragraph: {
      control: "text",
      description: "Párrafo de apoyo bajo el titular, en `--text-lg`.",
    },
    imageSrc: {
      control: "text",
      description:
        "URL de la imagen de fondo. Si falta, el bloque pinta `--primary` con `--primary-foreground`.",
    },
    imageAlt: {
      control: "text",
      description: "Texto alternativo de la imagen de fondo. Vacío la marca como decorativa.",
    },
    ctaLabel: {
      control: "text",
      description: "Etiqueta del CTA en píldora. Se renderiza solo si también hay `ctaHref`.",
    },
    ctaHref: {
      control: "text",
      description: "Destino del CTA; el botón se comporta como enlace.",
    },
    className: {
      control: "text",
      description: "Clases extra que se suman a la raíz del bloque.",
    },
  },
  render: (args) => <HeroBanner {...args} />,
} satisfies Meta<HeroBannerProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ConImagen: Story = {
  name: "Con imagen",
  args: {
    title: "Bienvenido a Valencia Toastmasters",
    paragraph:
      "Un club donde se aprende a hablar en público con práctica real, feedback y un grupo que te acompaña.",
    imageSrc: IMAGE,
    imageAlt: "Fondo decorativo de la cabecera",
    ctaLabel: "Conocé la próxima reunión",
    ctaHref: "#reunion",
  },
};

export const SinImagen: Story = {
  name: "Sin imagen",
  args: {
    title: "Bienvenido a Valencia Toastmasters",
    paragraph:
      "Un club donde se aprende a hablar en público con práctica real, feedback y un grupo que te acompaña.",
  },
};
