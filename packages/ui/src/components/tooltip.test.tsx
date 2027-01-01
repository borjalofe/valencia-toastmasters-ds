import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

/** Un tooltip no puede llevar ningún elemento enfocable adentro. */
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const PARTES = ["TooltipProvider", "Tooltip", "TooltipTrigger", "TooltipContent"] as const;

function Ayuda({
  delayDuration,
  skipDelayDuration,
}: {
  delayDuration?: number;
  skipDelayDuration?: number;
}) {
  return (
    <div>
      <TooltipProvider delayDuration={delayDuration} skipDelayDuration={skipDelayDuration}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary">Copiar enlace</Button>
          </TooltipTrigger>
          <TooltipContent>Copia la dirección de esta reunión</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

afterEach(() => {
  vi.useRealTimers();
});

describe("Tooltip", () => {
  it("se re-exporta desde el barril y marca las partes que renderizan DOM", () => {
    for (const parte of PARTES) {
      expect(ui[parte]).toBeDefined();
    }

    render(<Ayuda />);

    expect(screen.getByRole("button", { name: "Copiar enlace" })).toHaveAttribute(
      "data-slot",
      "tooltip-trigger",
    );
  });

  it("abre con el foco de teclado, usa role tooltip y enlaza aria-describedby con el id", async () => {
    const user = userEvent.setup();

    render(<Ayuda delayDuration={0} />);

    await user.tab();
    const trigger = screen.getByRole("button", { name: "Copiar enlace" });
    expect(trigger).toHaveFocus();

    const contenido = await screen.findByRole("tooltip");
    expect(contenido).toBeVisible();
    expect(contenido).toHaveAttribute("data-slot", "tooltip-content");
    expect(trigger).toHaveAttribute("aria-describedby", contenido.id);
    expect(contenido.id).not.toBe("");
  });

  it("con el puntero aparece a los 700 ms por defecto y en el acto con delayDuration 0", () => {
    vi.useFakeTimers();

    const { unmount } = render(<Ayuda />);
    const trigger = screen.getByRole("button", { name: "Copiar enlace" });

    act(() => {
      fireEvent.pointerMove(trigger, { pointerType: "mouse" });
    });
    act(() => {
      vi.advanceTimersByTime(699);
    });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    unmount();

    render(<Ayuda delayDuration={0} />);
    const triggerCero = screen.getByRole("button", { name: "Copiar enlace" });
    act(() => {
      fireEvent.pointerMove(triggerCero, { pointerType: "mouse" });
    });
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("no tiene ningún elemento enfocable dentro del contenido", async () => {
    const user = userEvent.setup();

    render(<Ayuda delayDuration={0} />);

    await user.tab();
    const contenido = await screen.findByRole("tooltip");

    expect(contenido.querySelectorAll(FOCUSABLE_SELECTOR).length).toBe(0);
  });

  it("cierra con Escape sin mover el foco fuera del trigger", async () => {
    const user = userEvent.setup();

    render(<Ayuda delayDuration={0} />);

    await user.tab();
    const trigger = screen.getByRole("button", { name: "Copiar enlace" });
    await screen.findByRole("tooltip");

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("mantiene el nombre accesible del trigger con el tooltip abierto", async () => {
    const user = userEvent.setup();

    render(<Ayuda delayDuration={0} />);

    await user.tab();
    await screen.findByRole("tooltip");

    expect(screen.getByRole("button", { name: "Copiar enlace" })).toHaveAccessibleName(
      "Copiar enlace",
    );
  });

  it("no tiene violaciones de axe con el tooltip abierto", async () => {
    const user = userEvent.setup();

    const { container } = render(<Ayuda delayDuration={0} />);

    await user.tab();
    await screen.findByRole("tooltip");

    expect(await axe(container)).toHaveNoViolations();
  });
});
