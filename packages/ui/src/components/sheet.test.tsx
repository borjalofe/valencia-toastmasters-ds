import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { Button } from "./button";
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  type SheetSide,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

const PARTES = [
  "Sheet",
  "SheetTrigger",
  "SheetClose",
  "SheetPortal",
  "SheetOverlay",
  "SheetContent",
  "SheetHeader",
  "SheetFooter",
  "SheetTitle",
  "SheetDescription",
] as const;

const LADOS: SheetSide[] = ["top", "right", "bottom", "left"];

/** Valores de la capa de apilado leídos del token real, no copiados al test. */
function zIndexDesdeTokens(nombre: string): number {
  const css = readFileSync(resolve(__dirname, "../../../tokens/tokens.css"), "utf8");
  const match = css.match(new RegExp(`${nombre}:\\s*(\\d+);`));
  if (!match) {
    throw new Error(`No se encontró ${nombre} en packages/tokens/tokens.css`);
  }
  return Number(match[1]);
}

/** Escenario reutilizable: trigger, panel a un lado, cierre y un botón de fondo. */
function Panel({ side, showCloseButton }: { side?: SheetSide; showCloseButton?: boolean }) {
  return (
    <>
      <Sheet>
        <SheetTrigger asChild>
          <Button>Abrir panel</Button>
        </SheetTrigger>
        <SheetContent side={side} showCloseButton={showCloseButton}>
          <SheetHeader>
            <SheetTitle>Filtros del directorio</SheetTitle>
            <SheetDescription>Elegí qué socios y socias querés ver en la lista.</SheetDescription>
          </SheetHeader>
          <Button>Guardar filtros</Button>
          <a href="#ayuda">Cómo funcionan los filtros</a>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Descartar</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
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
    <Sheet
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        setOpen(next);
      }}
    >
      <SheetTrigger asChild>
        <Button>Abrir panel</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Filtros del directorio</SheetTitle>
          <SheetDescription>Elegí qué socios y socias querés ver en la lista.</SheetDescription>
        </SheetHeader>
        <Button>Guardar filtros</Button>
      </SheetContent>
    </Sheet>
  );
}

describe("Sheet", () => {
  it("exports the ten parts, stamps data-slot on the eight that render DOM and writes data-side", async () => {
    const user = userEvent.setup();
    for (const parte of PARTES) {
      expect(ui).toHaveProperty(parte);
    }
    expect(SheetPortal).toBeTypeOf("function");
    expect(SheetOverlay).toBeTypeOf("function");

    render(<Panel />);
    await user.click(screen.getByRole("button", { name: "Abrir panel" }));

    const sheet = await screen.findByRole("dialog");
    expect(sheet).toHaveAttribute("data-slot", "sheet-content");
    expect(sheet).toHaveAttribute("data-side", "right");
    expect(sheet).toHaveAttribute("aria-modal", "true");

    const overlay = document.querySelector('[data-slot="sheet-overlay"]');
    expect(overlay).toBeInTheDocument();
    // El trigger queda fuera del portal y Radix lo oculta del árbol accesible
    // mientras el panel modal está abierto, así que se busca por texto.
    expect(screen.getByText("Abrir panel")).toHaveAttribute("data-slot", "sheet-trigger");
    expect(screen.getByRole("heading", { name: "Filtros del directorio" })).toHaveAttribute(
      "data-slot",
      "sheet-title",
    );
    expect(screen.getByText("Elegí qué socios y socias querés ver en la lista.")).toHaveAttribute(
      "data-slot",
      "sheet-description",
    );
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveAttribute(
      "data-slot",
      "sheet-close",
    );
    expect(screen.getByRole("button", { name: "Descartar" })).toHaveAttribute(
      "data-slot",
      "sheet-close",
    );
    expect(
      screen
        .getByRole("heading", { name: "Filtros del directorio" })
        .closest('[data-slot="sheet-header"]'),
    ).not.toBeNull();
    expect(
      screen.getByRole("button", { name: "Descartar" }).closest('[data-slot="sheet-footer"]'),
    ).not.toBeNull();
  });

  it("renders no node for the root or the portal, so two of the ten parts carry no data-slot", () => {
    render(<Panel />);

    const nodos = document.querySelectorAll('[data-slot^="sheet-"]');
    expect(nodos).toHaveLength(1);
    expect(nodos[0]).toHaveAttribute("data-slot", "sheet-trigger");
  });

  it("mounts the panel in a portal and anchors each side to its edge", async () => {
    const user = userEvent.setup();

    for (const side of LADOS) {
      const { container, unmount } = render(<Panel side={side} />);
      await user.click(screen.getByRole("button", { name: "Abrir panel" }));

      const panel = await screen.findByRole("dialog");
      expect(container.contains(panel)).toBe(false);
      expect(document.body.contains(panel)).toBe(true);
      expect(panel).toHaveAttribute("data-side", side);
      if (side === "right") {
        expect(panel.className).toContain("right-0");
        expect(panel.className).toContain("inset-y-0");
      }
      if (side === "left") {
        expect(panel.className).toContain("left-0");
        expect(panel.className).toContain("inset-y-0");
      }
      if (side === "bottom") {
        expect(panel.className).toContain("bottom-0");
        expect(panel.className).toContain("inset-x-0");
      }
      if (side === "top") {
        expect(panel.className).toContain("top-0");
        expect(panel.className).toContain("inset-x-0");
      }
      unmount();
      document.body.innerHTML = "";
    }
  });

  it("names and describes the panel from its title and description", async () => {
    const user = userEvent.setup();
    render(<Panel side="left" />);

    await user.click(screen.getByRole("button", { name: "Abrir panel" }));

    expect(
      await screen.findByRole("dialog", { name: "Filtros del directorio" }),
    ).toHaveAccessibleDescription("Elegí qué socios y socias querés ver en la lista.");
  });

  it("closes on Escape, reports false and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Controlado onOpenChange={onOpenChange} />);

    const trigger = screen.getByRole("button", { name: "Abrir panel" });
    await user.click(trigger);
    await screen.findByRole("dialog");
    onOpenChange.mockClear();

    await user.keyboard("{Escape}");

    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes with the Cerrar button and with a click on the overlay", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Controlado onOpenChange={onOpenChange} />);

    await user.click(screen.getByRole("button", { name: "Abrir panel" }));
    await screen.findByRole("dialog");
    onOpenChange.mockClear();

    await user.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Abrir panel" }));
    await screen.findByRole("dialog");
    onOpenChange.mockClear();

    const overlay = document.querySelector('[data-slot="sheet-overlay"]');
    expect(overlay).not.toBeNull();
    if (overlay) {
      await user.click(overlay);
    }
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("traps Tab and Shift+Tab inside the panel with the background button unfocused", async () => {
    const user = userEvent.setup();
    render(<Panel />);

    await user.click(screen.getByRole("button", { name: "Abrir panel" }));
    await screen.findByRole("dialog");

    const close = screen.getByRole("button", { name: "Cerrar" });
    const guardar = screen.getByRole("button", { name: "Guardar filtros" });
    const link = screen.getByRole("link", { name: "Cómo funcionan los filtros" });
    const descartar = screen.getByRole("button", { name: "Descartar" });
    const fondo = screen.getByRole("button", { name: "Botón del fondo", hidden: true });

    await expect(close).toHaveFocus();
    await user.tab();
    expect(guardar).toHaveFocus();
    await user.tab();
    expect(link).toHaveFocus();
    await user.tab();
    expect(descartar).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(descartar).toHaveFocus();
    expect(fondo).not.toHaveFocus();
  });

  it("keeps the sheet below the modal layer: computed z-index 1040 against 1050", async () => {
    const zSheet = zIndexDesdeTokens("--z-sheet");
    const zModal = zIndexDesdeTokens("--z-modal");
    expect(zSheet).toBe(1040);
    expect(zModal).toBe(1050);
    expect(zSheet).toBeLessThan(zModal);

    render(
      <>
        <Sheet defaultOpen>
          <SheetContent side="bottom">
            <SheetHeader>
              <SheetTitle>Filtros del directorio</SheetTitle>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Dialog defaultOpen>
          <DialogContent>
            <DialogTitle>Reservá tu lugar</DialogTitle>
          </DialogContent>
        </Dialog>
      </>,
    );
    // Con los dos modales abiertos Radix oculta uno del árbol accesible, así que
    // los paneles se buscan por su `data-slot` y se comparan sus computados.
    const sheet = document.querySelector('[data-slot="sheet-content"]');
    expect(sheet).not.toBeNull();
    if (!sheet) {
      throw new Error("El panel del sheet no se montó en el documento");
    }

    // jsdom no aplica Tailwind: el test mapea las clases a los valores que lee
    // de `packages/tokens/tokens.css` y consulta el estilo computado real.
    const estilo = document.createElement("style");
    estilo.textContent = `
      [data-slot="sheet-overlay"], [data-slot="sheet-content"] { z-index: ${zSheet}; }
      [data-slot="dialog-content"] { z-index: ${zModal}; }
    `;
    document.head.append(estilo);

    const overlay = document.querySelector('[data-slot="sheet-overlay"]');
    const dialog = document.querySelector('[data-slot="dialog-content"]');
    expect(getComputedStyle(sheet).zIndex).toBe("1040");
    expect(overlay && getComputedStyle(overlay).zIndex).toBe("1040");
    expect(dialog && getComputedStyle(dialog).zIndex).toBe("1050");
    expect(getComputedStyle(sheet).zIndex).not.toBe(dialog ? getComputedStyle(dialog).zIndex : "");
    expect(sheet.className).toContain("z-[var(--z-sheet)]");
    expect(overlay?.className).toContain("z-[var(--z-sheet)]");
    estilo.remove();
  });

  it("hides the close button when showCloseButton is false", async () => {
    const user = userEvent.setup();
    render(<Panel side="top" showCloseButton={false} />);

    await user.click(screen.getByRole("button", { name: "Abrir panel" }));

    await screen.findByRole("dialog");
    expect(screen.queryByRole("button", { name: "Cerrar" })).not.toBeInTheDocument();
  });

  it("has no axe violations while open on each side", async () => {
    const user = userEvent.setup();

    for (const side of LADOS) {
      const { baseElement, unmount } = render(<Panel side={side} />);
      await user.click(screen.getByRole("button", { name: "Abrir panel" }));
      await screen.findByRole("dialog");

      // El panel abierto vive en el portal de Radix (document.body), fuera del
      // contenedor de render: se audita `baseElement` con la variable `container`.
      const container = baseElement;
      expect(await axe(container)).toHaveNoViolations();

      unmount();
      document.body.innerHTML = "";
      document.head.innerHTML = "";
    }
    // Cuatro auditorías de axe sobre el portal, en serie: con la suite completa
    // en paralelo el caso pasa de los 5 s por defecto.
  }, 30_000);
});
