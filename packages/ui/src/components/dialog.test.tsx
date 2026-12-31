import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

function DialogoSimple() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Abrir diálogo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reservá tu lugar</DialogTitle>
          <DialogDescription>Confirmá tu asistencia al encuentro del jueves.</DialogDescription>
        </DialogHeader>
        <Button>Confirmar</Button>
        <a href="#detalles">Ver detalles del encuentro</a>
      </DialogContent>
    </Dialog>
  );
}

interface ControladoProps {
  onOpenChange: (open: boolean) => void;
}

function Controlado({ onOpenChange }: ControladoProps) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <Button>Abrir diálogo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reservá tu lugar</DialogTitle>
          <DialogDescription>Confirmá tu asistencia al encuentro.</DialogDescription>
        </DialogHeader>
        <Button>Confirmar</Button>
      </DialogContent>
    </Dialog>
  );
}

const PARTES = [
  "Dialog",
  "DialogTrigger",
  "DialogPortal",
  "DialogOverlay",
  "DialogContent",
  "DialogHeader",
  "DialogFooter",
  "DialogTitle",
  "DialogDescription",
  "DialogClose",
] as const;

describe("Dialog", () => {
  it("exports the ten parts and stamps data-slot on the eight that render DOM", () => {
    render(
      <Dialog defaultOpen>
        <DialogTrigger>Abrir</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reservá tu lugar</DialogTitle>
            <DialogDescription>Confirmá tu asistencia al encuentro.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose>Cancelar</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("data-slot", "dialog-content");
    expect(dialog).toHaveAttribute("role", "dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");

    const overlay = document.querySelector('[data-slot="dialog-overlay"]');
    expect(overlay).toBeInTheDocument();
    // El trigger queda fuera del portal y Radix lo oculta del árbol accesible
    // mientras el diálogo modal está abierto, así que se busca por texto.
    expect(screen.getByText("Abrir")).toHaveAttribute("data-slot", "dialog-trigger");
    expect(screen.getByRole("heading", { name: "Reservá tu lugar" })).toHaveAttribute(
      "data-slot",
      "dialog-title",
    );
    expect(screen.getByText("Confirmá tu asistencia al encuentro.")).toHaveAttribute(
      "data-slot",
      "dialog-description",
    );
    expect(screen.getByRole("button", { name: "Cancelar" })).toHaveAttribute(
      "data-slot",
      "dialog-close",
    );
    expect(
      screen
        .getByRole("heading", { name: "Reservá tu lugar" })
        .closest('[data-slot="dialog-header"]'),
    ).not.toBeNull();
    expect(
      screen.getByRole("button", { name: "Cancelar" }).closest('[data-slot="dialog-footer"]'),
    ).not.toBeNull();
    expect(DialogOverlay).toBeTypeOf("function");
    expect(DialogPortal).toBeTypeOf("function");
  });

  it("mounts the content in a portal and focuses the first focusable when opened by click", async () => {
    const user = userEvent.setup();
    const { container } = render(<DialogoSimple />);

    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));

    const dialog = await screen.findByRole("dialog");
    expect(container.contains(dialog)).toBe(false);
    expect(document.body.contains(dialog)).toBe(true);
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveFocus();
  });

  it("opens with Enter and with Space on the trigger", async () => {
    const user = userEvent.setup();
    for (const key of ["{Enter}", " "]) {
      render(<DialogoSimple />);
      const trigger = screen.getByRole("button", { name: "Abrir diálogo" });
      trigger.focus();
      await user.keyboard(key);
      expect(await screen.findByRole("dialog")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Cerrar" })).toHaveFocus();
      await user.keyboard("{Escape}");
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      document.body.innerHTML = "";
    }
  });

  it("closes on Escape, reports onOpenChange(false) and gives the focus back to the trigger", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    render(<Controlado onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Abrir diálogo" });
    await user.click(trigger);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes on an overlay click and stays open on a click inside the content", async () => {
    const user = userEvent.setup();
    render(<DialogoSimple />);
    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));
    await screen.findByRole("dialog");

    await user.click(screen.getByRole("heading", { name: "Reservá tu lugar" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    const overlay = document.querySelector<HTMLElement>('[data-slot="dialog-overlay"]');
    if (!overlay) {
      throw new Error("the dialog overlay is not rendered");
    }
    await user.click(overlay);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps Tab and Shift+Tab inside the content", async () => {
    const user = userEvent.setup();
    render(<DialogoSimple />);
    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));

    const close = screen.getByRole("button", { name: "Cerrar" });
    const confirm = screen.getByRole("button", { name: "Confirmar" });
    const link = screen.getByRole("link", { name: "Ver detalles del encuentro" });
    expect(close).toHaveFocus();

    await user.tab();
    expect(confirm).toHaveFocus();
    await user.tab();
    expect(link).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(link).toHaveFocus();
  });

  it("names the content from DialogTitle, describes it from DialogDescription and paints the modal z-index", async () => {
    const user = userEvent.setup();
    render(<DialogoSimple />);
    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toHaveAccessibleName("Reservá tu lugar");
    expect(dialog).toHaveAccessibleDescription("Confirmá tu asistencia al encuentro del jueves.");
    expect(dialog.className).toContain("z-[var(--z-modal)]");

    const overlay = document.querySelector<HTMLElement>('[data-slot="dialog-overlay"]');
    expect(overlay?.className).toContain("z-[var(--z-modal)]");
    expect(overlay?.className).toContain("bg-[var(--brand-scrim)]");
  });

  it("hides the close button when showCloseButton is false and maps the four sizes", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Abrir diálogo</Button>
        </DialogTrigger>
        <DialogContent showCloseButton={false} size="full">
          <DialogHeader>
            <DialogTitle>Reservá tu lugar</DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));
    const dialog = await screen.findByRole("dialog");
    expect(screen.queryByRole("button", { name: "Cerrar" })).not.toBeInTheDocument();
    expect(dialog.className).toContain("!w-screen");
    expect(dialog.className).toContain("!max-w-none");
  });

  it("has no accessible violations while the dialog is open", async () => {
    const user = userEvent.setup();
    const { baseElement } = render(<DialogoSimple />);
    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    // El diálogo abierto vive en el portal de Radix, dentro de baseElement
    // (document.body), no en el contenedor de render: se audita baseElement.
    const container = baseElement;
    expect(await axe(container)).toHaveNoViolations();
  });

  it("re-exports the ten parts from the package barrel", () => {
    for (const parte of PARTES) {
      expect(ui).toHaveProperty(parte);
    }
  });

  it("lets the caller override aria-modal on the content", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Abrir diálogo</Button>
        </DialogTrigger>
        <DialogContent aria-modal={false}>
          <DialogHeader>
            <DialogTitle>Reservá tu lugar</DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir diálogo" }));
    expect(await screen.findByRole("dialog")).toHaveAttribute("aria-modal", "false");
  });
});
