import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";

/** Enfocables que el contenido de un hover card no puede tener nunca. */
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const PARTES = ["HoverCard", "HoverCardTrigger", "HoverCardContent"] as const;

function Tarjeta({ openDelay, closeDelay }: { openDelay?: number; closeDelay?: number }) {
  return (
    <div>
      <p>La ficha completa está más abajo en la página.</p>
      <HoverCard openDelay={openDelay} closeDelay={closeDelay}>
        <HoverCardTrigger asChild>
          <a href="/socias/socia-del-mes">Socia del mes</a>
        </HoverCardTrigger>
        <HoverCardContent>
          <p className="text-popover-foreground">Socia del mes</p>
          <p>Coordina el cronometraje de la reunión del primer jueves.</p>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}

afterEach(() => {
  vi.useRealTimers();
});

describe("HoverCard", () => {
  it("se re-exporta desde el barril y marca las partes que renderizan DOM", () => {
    for (const parte of PARTES) {
      expect(ui[parte]).toBeDefined();
    }

    render(<Tarjeta />);

    expect(screen.getByRole("link", { name: "Socia del mes" })).toHaveAttribute(
      "data-slot",
      "hover-card-trigger",
    );
  });

  it("respeta openDelay 700 y closeDelay 300 con temporizadores falsos", () => {
    vi.useFakeTimers();

    render(<Tarjeta openDelay={700} closeDelay={300} />);
    const trigger = screen.getByRole("link", { name: "Socia del mes" });

    act(() => {
      fireEvent.pointerEnter(trigger, { pointerType: "mouse" });
    });

    act(() => {
      vi.advanceTimersByTime(699);
    });
    expect(document.querySelector('[data-slot="hover-card-content"]')).toBeNull();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    const contenido = document.querySelector('[data-slot="hover-card-content"]');
    expect(contenido).not.toBeNull();
    expect(contenido).toHaveAttribute("data-state", "open");

    act(() => {
      fireEvent.pointerLeave(trigger, { pointerType: "mouse" });
    });

    act(() => {
      vi.advanceTimersByTime(299);
    });
    expect(document.querySelector('[data-slot="hover-card-content"]')).toHaveAttribute(
      "data-state",
      "open",
    );

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(document.querySelector('[data-slot="hover-card-content"]')).toBeNull();
  });

  it("abre el contenido con el foco de teclado en el trigger", async () => {
    const user = userEvent.setup();

    render(<Tarjeta openDelay={0} closeDelay={0} />);

    await user.tab();
    const trigger = screen.getByRole("link", { name: "Socia del mes" });
    expect(trigger).toHaveFocus();

    const contenido = await screen.findByText(
      "Coordina el cronometraje de la reunión del primer jueves.",
    );
    expect(contenido).toBeVisible();
    expect(document.querySelector('[data-slot="hover-card-content"]')).toHaveAttribute(
      "data-state",
      "open",
    );
  });

  it("no tiene ningún elemento enfocable dentro del contenido", async () => {
    const user = userEvent.setup();

    render(<Tarjeta openDelay={0} closeDelay={0} />);

    await user.tab();
    await screen.findByText("Coordina el cronometraje de la reunión del primer jueves.");

    const contenido = document.querySelector('[data-slot="hover-card-content"]');
    if (!contenido) {
      throw new Error("El contenido del hover card no está en el documento");
    }
    expect(contenido.querySelectorAll(FOCUSABLE_SELECTOR).length).toBe(0);
  });

  it("cierra con Escape el contenido abierto por foco sin mover el foco", async () => {
    const user = userEvent.setup();

    render(<Tarjeta openDelay={0} closeDelay={0} />);

    await user.tab();
    const trigger = screen.getByRole("link", { name: "Socia del mes" });
    await screen.findByText("Coordina el cronometraje de la reunión del primer jueves.");

    await user.keyboard("{Escape}");

    expect(
      screen.queryByText("Coordina el cronometraje de la reunión del primer jueves."),
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("repite en la página el texto que muestra en el contenido", async () => {
    const user = userEvent.setup();

    render(<Tarjeta openDelay={0} closeDelay={0} />);

    await user.tab();
    await screen.findByText("Coordina el cronometraje de la reunión del primer jueves.");

    expect(screen.getAllByText("Socia del mes").length).toBeGreaterThan(1);
  });

  it("no tiene violaciones de axe con el contenido abierto", async () => {
    const user = userEvent.setup();

    const { container } = render(<Tarjeta openDelay={0} closeDelay={0} />);

    await user.tab();
    await screen.findByText("Coordina el cronometraje de la reunión del primer jueves.");

    expect(await axe(container)).toHaveNoViolations();
  });
});
