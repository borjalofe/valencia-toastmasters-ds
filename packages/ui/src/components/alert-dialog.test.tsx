import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";

const PARTES = [
  "AlertDialog",
  "AlertDialogTrigger",
  "AlertDialogPortal",
  "AlertDialogOverlay",
  "AlertDialogContent",
  "AlertDialogHeader",
  "AlertDialogFooter",
  "AlertDialogTitle",
  "AlertDialogDescription",
  "AlertDialogAction",
  "AlertDialogCancel",
] as const;

/** Escenario reutilizable: trigger, confirmación destructiva, cancelar y un botón de fondo. */
function Confirmacion({ onConfirm = () => {} }: { onConfirm?: () => void }) {
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button>Dar de baja la inscripción</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Dar de baja la inscripción?</AlertDialogTitle>
            <AlertDialogDescription>
              La vacante se libera y no se puede recuperar desde esta pantalla.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Conservar mi lugar</AlertDialogCancel>
            <AlertDialogAction onClick={onConfirm}>Dar de baja</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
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
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        setOpen(next);
      }}
    >
      <AlertDialogTrigger asChild>
        <Button>Dar de baja la inscripción</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Dar de baja la inscripción?</AlertDialogTitle>
          <AlertDialogDescription>La vacante se libera.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Conservar mi lugar</AlertDialogCancel>
          <AlertDialogAction>Dar de baja</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

describe("AlertDialog", () => {
  it("exports the eleven parts and stamps data-slot on the nine that render DOM", () => {
    for (const parte of PARTES) {
      expect(ui).toHaveProperty(parte);
    }
    expect(AlertDialogPortal).toBeTypeOf("function");
    expect(AlertDialogOverlay).toBeTypeOf("function");

    render(
      <AlertDialog defaultOpen>
        <AlertDialogTrigger>Dar de baja la inscripción</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Dar de baja la inscripción?</AlertDialogTitle>
            <AlertDialogDescription>La vacante se libera.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Conservar mi lugar</AlertDialogCancel>
            <AlertDialogAction>Dar de baja</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );

    const dialog = screen.getByRole("alertdialog");
    expect(dialog).toHaveAttribute("data-slot", "alert-dialog-content");
    expect(dialog).toHaveAttribute("role", "alertdialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");

    const overlay = document.querySelector('[data-slot="alert-dialog-overlay"]');
    expect(overlay).toBeInTheDocument();
    // El trigger queda fuera del portal y Radix lo oculta del árbol accesible
    // mientras el diálogo modal está abierto, así que se busca por texto.
    expect(screen.getByText("Dar de baja la inscripción")).toHaveAttribute(
      "data-slot",
      "alert-dialog-trigger",
    );
    expect(screen.getByRole("heading", { name: "¿Dar de baja la inscripción?" })).toHaveAttribute(
      "data-slot",
      "alert-dialog-title",
    );
    expect(screen.getByText("La vacante se libera.")).toHaveAttribute(
      "data-slot",
      "alert-dialog-description",
    );
    expect(screen.getByRole("button", { name: "Conservar mi lugar" })).toHaveAttribute(
      "data-slot",
      "alert-dialog-cancel",
    );
    expect(screen.getByRole("button", { name: "Dar de baja" })).toHaveAttribute(
      "data-slot",
      "alert-dialog-action",
    );
    expect(
      screen
        .getByRole("heading", { name: "¿Dar de baja la inscripción?" })
        .closest('[data-slot="alert-dialog-header"]'),
    ).not.toBeNull();
    expect(
      screen
        .getByRole("button", { name: "Conservar mi lugar" })
        .closest('[data-slot="alert-dialog-footer"]'),
    ).not.toBeNull();
  });

  it("renders no node for the root or the portal, so two of the eleven parts carry no data-slot", () => {
    render(
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button>Dar de baja la inscripción</Button>
        </AlertDialogTrigger>
      </AlertDialog>,
    );

    const nodos = document.querySelectorAll('[data-slot^="alert-dialog-"]');
    expect(nodos).toHaveLength(1);
    expect(nodos[0]).toHaveAttribute("data-slot", "alert-dialog-trigger");
  });

  it("mounts the content in a portal and focuses cancel before the action", async () => {
    const user = userEvent.setup();
    const { container } = render(<Confirmacion />);

    await user.click(screen.getByRole("button", { name: "Dar de baja la inscripción" }));

    const dialog = await screen.findByRole("alertdialog");
    expect(container.contains(dialog)).toBe(false);
    expect(document.body.contains(dialog)).toBe(true);
    expect(screen.getByRole("button", { name: "Conservar mi lugar" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Dar de baja" })).not.toHaveFocus();
  });

  it("names the dialog from its title and describes it from its description", async () => {
    const user = userEvent.setup();
    render(<Confirmacion />);

    await user.click(screen.getByRole("button", { name: "Dar de baja la inscripción" }));

    expect(
      await screen.findByRole("alertdialog", { name: "¿Dar de baja la inscripción?" }),
    ).toHaveAccessibleDescription(
      "La vacante se libera y no se puede recuperar desde esta pantalla.",
    );
  });

  it("keeps the alert dialog open when the overlay is clicked", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Controlado onOpenChange={onOpenChange} />);

    await user.click(screen.getByRole("button", { name: "Dar de baja la inscripción" }));
    const dialog = await screen.findByRole("alertdialog");
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    onOpenChange.mockClear();

    const overlay = document.querySelector('[data-slot="alert-dialog-overlay"]');
    expect(overlay).not.toBeNull();
    if (overlay) {
      await user.click(overlay);
    }

    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("closes on Escape, reports false and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Controlado onOpenChange={onOpenChange} />);

    const trigger = screen.getByRole("button", { name: "Dar de baja la inscripción" });
    await user.click(trigger);
    await screen.findByRole("alertdialog");
    onOpenChange.mockClear();

    await user.keyboard("{Escape}");

    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("runs the action onClick and styles action destructively and cancel as outline", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(<Confirmacion onConfirm={onConfirm} />);

    await user.click(screen.getByRole("button", { name: "Dar de baja la inscripción" }));
    const action = await screen.findByRole("button", { name: "Dar de baja" });
    const cancel = screen.getByRole("button", { name: "Conservar mi lugar" });

    expect(action.className).toContain("bg-destructive");
    expect(action.className).toContain("text-destructive-foreground");
    expect(cancel.className).toContain("border-border");
    expect(cancel.className).toContain("bg-background");
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();

    await user.click(action);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("traps Tab and Shift+Tab between cancel and action", async () => {
    const user = userEvent.setup();
    render(<Confirmacion />);

    await user.click(screen.getByRole("button", { name: "Dar de baja la inscripción" }));
    const cancel = await screen.findByRole("button", { name: "Conservar mi lugar" });
    const action = screen.getByRole("button", { name: "Dar de baja" });
    const fondo = screen.getByRole("button", { name: "Botón del fondo", hidden: true });

    expect(cancel).toHaveFocus();
    await user.tab();
    expect(action).toHaveFocus();
    await user.tab();
    expect(cancel).toHaveFocus();
    await user.tab({ shift: true });
    expect(action).toHaveFocus();
    expect(fondo).not.toHaveFocus();
  });

  it("has no axe violations while open", async () => {
    const user = userEvent.setup();
    const { baseElement } = render(<Confirmacion />);

    await user.click(screen.getByRole("button", { name: "Dar de baja la inscripción" }));
    await screen.findByRole("alertdialog");

    // El diálogo abierto vive en el portal de Radix (document.body), fuera del
    // contenedor de render: se audita `baseElement` con la variable `container`.
    const container = baseElement;
    expect(await axe(container)).toHaveNoViolations();
  });
});
