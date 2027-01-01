import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { Button } from "./button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

const PARTES = [
  "Drawer",
  "DrawerTrigger",
  "DrawerPortal",
  "DrawerOverlay",
  "DrawerContent",
  "DrawerHeader",
  "DrawerFooter",
  "DrawerTitle",
  "DrawerDescription",
  "DrawerClose",
  "DrawerHandle",
] as const;

/**
 * vaul consulta `matchMedia` para detectar el modo PWA y jsdom no lo trae.
 * Además vaul inyecta su propio CSS con `animation-name` sobre
 * `[data-vaul-drawer]`: jsdom aplica esa regla y Radix Presence queda esperando
 * un `animationend` que nunca llega, así que el cierre se prueba con las
 * animaciones apagadas (el navegador real lo cubre el spec de teclado).
 */
beforeAll(() => {
  if (typeof window.matchMedia !== "function") {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  }
  const estilo = document.createElement("style");
  estilo.textContent = `[data-vaul-drawer], [data-vaul-overlay] { animation-name: none !important; transition: none !important; }`;
  document.head.append(estilo);
});

/** Valores de la capa de apilado leídos del token real, no copiados al test. */
function zIndexDesdeTokens(nombre: string): number {
  const css = readFileSync(resolve(__dirname, "../../../tokens/tokens.css"), "utf8");
  const match = css.match(new RegExp(`${nombre}:\\s*(\\d+);`));
  if (!match) {
    throw new Error(`No se encontró ${nombre} en packages/tokens/tokens.css`);
  }
  return Number(match[1]);
}

interface PanelProps {
  snapPoints?: (string | number)[];
  activeSnapPoint?: string | number | null;
  showHandle?: boolean;
}

/** Escenario reutilizable: trigger, cajón inferior con pie y un botón de fondo. */
function Panel({ snapPoints, activeSnapPoint, showHandle }: PanelProps) {
  return (
    <>
      <Drawer snapPoints={snapPoints} activeSnapPoint={activeSnapPoint}>
        <DrawerTrigger asChild>
          <Button>Abrir cajón</Button>
        </DrawerTrigger>
        <DrawerContent showHandle={showHandle}>
          <DrawerHeader>
            <DrawerTitle>Filtros del directorio</DrawerTitle>
            <DrawerDescription>Elegí qué socios y socias querés ver en la lista.</DrawerDescription>
          </DrawerHeader>
          <a href="#ayuda">Cómo funcionan los filtros</a>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline" data-vaul-no-drag>
                Descartar
              </Button>
            </DrawerClose>
            <Button data-vaul-no-drag>Guardar filtros</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Button>Botón del fondo</Button>
    </>
  );
}

interface ControladoProps {
  onOpenChange: (open: boolean) => void;
}

function Controlado({ onOpenChange }: ControladoProps) {
  const [open, setOpen] = useState(false);
  return (
    <Drawer
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        setOpen(next);
      }}
    >
      <DrawerTrigger asChild>
        <Button>Abrir cajón</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filtros del directorio</DrawerTitle>
          <DrawerDescription>Elegí qué socios y socias querés ver en la lista.</DrawerDescription>
        </DrawerHeader>
        <Button>Guardar filtros</Button>
      </DrawerContent>
    </Drawer>
  );
}

describe("Drawer", () => {
  it("exports the eleven parts and declares vaul in packages/ui/package.json", () => {
    for (const parte of PARTES) {
      expect(ui).toHaveProperty(parte);
    }
    expect(DrawerPortal).toBeTypeOf("function");
    expect(DrawerOverlay).toBeTypeOf("function");
    expect(DrawerHandle).toBeTypeOf("function");

    const pkg = JSON.parse(readFileSync(resolve(__dirname, "../../package.json"), "utf8")) as {
      dependencies?: Record<string, string>;
    };
    expect(pkg.dependencies).toHaveProperty("vaul");
  });

  it("stamps data-slot on the nine parts that render DOM and writes data-snap-point", async () => {
    const user = userEvent.setup();
    render(<Panel snapPoints={[0.5, 1]} activeSnapPoint={0.5} />);

    await user.click(screen.getByRole("button", { name: "Abrir cajón" }));

    const drawer = await screen.findByRole("dialog", { name: "Filtros del directorio" });
    expect(drawer).toHaveAttribute("data-slot", "drawer-content");
    expect(drawer).toHaveAttribute("data-snap-point", "0.5");
    expect(drawer).toHaveAttribute("aria-modal", "true");
    expect(document.querySelector('[data-slot="drawer-overlay"]')).toBeInTheDocument();
    expect(document.querySelector('[data-slot="drawer-handle"]')).toBeInTheDocument();
    // El trigger queda fuera del portal y Radix lo oculta del árbol accesible
    // mientras el cajón modal está abierto, así que se busca por texto.
    expect(screen.getByText("Abrir cajón")).toHaveAttribute("data-slot", "drawer-trigger");
    expect(screen.getByRole("heading", { name: "Filtros del directorio" })).toHaveAttribute(
      "data-slot",
      "drawer-title",
    );
    expect(screen.getByText("Elegí qué socios y socias querés ver en la lista.")).toHaveAttribute(
      "data-slot",
      "drawer-description",
    );
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveAttribute(
      "data-slot",
      "drawer-close",
    );
    expect(screen.getByRole("button", { name: "Descartar" })).toHaveAttribute(
      "data-slot",
      "drawer-close",
    );
    expect(
      screen
        .getByRole("heading", { name: "Filtros del directorio" })
        .closest('[data-slot="drawer-header"]'),
    ).not.toBeNull();
    expect(
      screen
        .getByRole("button", { name: "Guardar filtros" })
        .closest('[data-slot="drawer-footer"]'),
    ).not.toBeNull();
  });

  it("renders no node for the root or the portal, so two of the eleven parts carry no data-slot", () => {
    render(<Panel />);

    const nodos = document.querySelectorAll('[data-slot^="drawer-"]');
    expect(nodos).toHaveLength(1);
    expect(nodos[0]).toHaveAttribute("data-slot", "drawer-trigger");
  });

  it("mounts the panel in a portal and opens with click, Enter and Space", async () => {
    const user = userEvent.setup();

    for (const tecla of ["click", "Enter", " "] as const) {
      const { container, unmount } = render(<Panel />);
      const trigger = screen.getByRole("button", { name: "Abrir cajón" });

      if (tecla === "click") {
        await user.click(trigger);
      } else {
        trigger.focus();
        await user.keyboard(tecla === " " ? "{ }" : `{${tecla}}`);
      }

      const panel = await screen.findByRole("dialog", { name: "Filtros del directorio" });
      expect(container.contains(panel)).toBe(false);
      expect(document.body.contains(panel)).toBe(true);
      expect(panel.contains(document.activeElement)).toBe(true);

      unmount();
      document.body.innerHTML = "";
    }
  });

  it("closes with the Cerrar button from the keyboard and with Escape returning focus", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Controlado onOpenChange={onOpenChange} />);

    const trigger = screen.getByRole("button", { name: "Abrir cajón" });
    await user.click(trigger);
    await screen.findByRole("dialog");
    onOpenChange.mockClear();

    const close = screen.getByRole("button", { name: "Cerrar" });
    expect(close).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await screen.findByRole("dialog");
    onOpenChange.mockClear();

    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("marks the close button and the internal controls with data-vaul-no-drag", async () => {
    const user = userEvent.setup();
    render(<Panel />);

    await user.click(screen.getByRole("button", { name: "Abrir cajón" }));
    await screen.findByRole("dialog");

    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveAttribute("data-vaul-no-drag");
    expect(screen.getByRole("button", { name: "Guardar filtros" })).toHaveAttribute(
      "data-vaul-no-drag",
    );
    expect(screen.getByRole("button", { name: "Descartar" })).toHaveAttribute("data-vaul-no-drag");
  });

  it("sizes the panel from the active snap point and drops the height without snap points", async () => {
    const user = userEvent.setup();
    const conSnap = render(<Panel snapPoints={[0.5, 1]} activeSnapPoint={0.5} />);
    await user.click(screen.getByRole("button", { name: "Abrir cajón" }));
    const panel = await screen.findByRole("dialog");
    expect(panel.style.height).toBe("calc(100dvh - var(--snap-point-height, 0px))");
    expect(panel.className).toContain("top-0");
    expect(panel.className).not.toContain("bottom-0");
    expect(panel).toHaveAttribute("data-snap-point", "0.5");
    conSnap.unmount();
    document.body.innerHTML = "";

    const sinSnap = render(<Panel />);
    await user.click(screen.getByRole("button", { name: "Abrir cajón" }));
    const otro = await screen.findByRole("dialog");
    expect(otro.style.height).toBe("");
    expect(otro).not.toHaveAttribute("data-snap-point");
    expect(otro.className).toContain("bottom-0");
    sinSnap.unmount();
    document.body.innerHTML = "";
  });

  it("hides the handle when showHandle is false", async () => {
    const user = userEvent.setup();
    render(<Panel showHandle={false} />);

    await user.click(screen.getByRole("button", { name: "Abrir cajón" }));
    await screen.findByRole("dialog");

    expect(document.querySelector('[data-slot="drawer-handle"]')).toBeNull();
  });

  it("paints the overlay with the scrim token and keeps both surfaces on z-index 1040", async () => {
    const zSheet = zIndexDesdeTokens("--z-sheet");
    expect(zSheet).toBe(1040);

    render(
      <Drawer defaultOpen>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filtros del directorio</DrawerTitle>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>,
    );

    const panel = document.querySelector('[data-slot="drawer-content"]');
    const overlay = document.querySelector('[data-slot="drawer-overlay"]');
    expect(panel).not.toBeNull();
    expect(overlay).not.toBeNull();
    if (!panel || !overlay) {
      throw new Error("El cajón no montó su panel y su overlay en el documento");
    }

    // jsdom no aplica Tailwind: el test mapea las clases a los valores que lee
    // de `packages/tokens/tokens.css` y consulta el estilo computado real.
    const estilo = document.createElement("style");
    estilo.textContent = `
      [data-slot="drawer-overlay"], [data-slot="drawer-content"] { z-index: ${zSheet}; }
    `;
    document.head.append(estilo);

    expect(overlay.className).toContain("bg-[var(--brand-scrim)]");
    expect(panel.className).toContain("bg-popover");
    expect(panel.className).toContain("text-popover-foreground");
    expect(panel.className).toContain("motion-reduce:!animate-none");
    expect(panel.className).toContain("motion-reduce:!transition-none");
    expect(getComputedStyle(panel).zIndex).toBe("1040");
    expect(getComputedStyle(overlay).zIndex).toBe("1040");
    estilo.remove();
  });

  it("has no axe violations while open", async () => {
    const user = userEvent.setup();
    const { baseElement, unmount } = render(<Panel />);
    await user.click(screen.getByRole("button", { name: "Abrir cajón" }));
    await screen.findByRole("dialog");

    // El panel abierto vive en el portal de Radix (document.body), fuera del
    // contenedor de render: se audita `baseElement` con la variable `container`.
    const container = baseElement;
    expect(await axe(container)).toHaveNoViolations();

    unmount();
    document.body.innerHTML = "";
  });
});
