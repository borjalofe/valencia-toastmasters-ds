import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { Button } from "./button";
import { Input } from "./input";
import { Popover, PopoverAnchor, PopoverClose, PopoverContent, PopoverTrigger } from "./popover";

const PARTES = [
  "Popover",
  "PopoverTrigger",
  "PopoverAnchor",
  "PopoverContent",
  "PopoverClose",
] as const;

/** Escenario reutilizable: trigger, contenido con un campo y un botón de fondo. */
function Panel() {
  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <Button>Abrir filtros</Button>
        </PopoverTrigger>
        <PopoverContent>
          <label htmlFor="popover-buscar">Buscar socio o socia</label>
          <Input id="popover-buscar" />
          <PopoverClose asChild>
            <Button variant="outline">Descartar</Button>
          </PopoverClose>
        </PopoverContent>
      </Popover>
      <Button>Botón del fondo</Button>
    </>
  );
}

describe("Popover", () => {
  it("exports the five parts and stamps data-slot on the four that render DOM", async () => {
    const user = userEvent.setup();
    for (const parte of PARTES) {
      expect(ui).toHaveProperty(parte);
    }

    const { baseElement } = render(
      <Popover>
        <PopoverAnchor asChild>
          <span>Ancla</span>
        </PopoverAnchor>
        <PopoverTrigger asChild>
          <Button>Abrir filtros</Button>
        </PopoverTrigger>
        <PopoverContent>Contenido</PopoverContent>
      </Popover>,
    );

    expect(baseElement.querySelector('[data-slot="popover-anchor"]')).not.toBeNull();
    const trigger = screen.getByRole("button", { name: "Abrir filtros" });
    expect(trigger).toHaveAttribute("data-slot", "popover-trigger");

    await user.click(trigger);
    const content = await screen.findByRole("dialog");
    expect(content).toHaveAttribute("data-slot", "popover-content");
  });

  it("mounts the content in a portal, links it to the trigger and sits on the 1000 layer", async () => {
    const user = userEvent.setup();
    const { container } = render(<Panel />);

    await user.click(screen.getByRole("button", { name: "Abrir filtros" }));
    const trigger = screen.getByRole("button", { name: "Abrir filtros" });
    const content = await screen.findByRole("dialog");

    expect(container.contains(content)).toBe(false);
    expect(content).toHaveAttribute("aria-labelledby", trigger.id);
    expect(trigger.id).not.toBe("");
    expect(content.className).toContain("z-[var(--z-dropdown)]");
    expect(content.className).toContain("w-72");
  });

  it("closes with Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(<Panel />);
    const trigger = screen.getByRole("button", { name: "Abrir filtros" });

    await user.click(trigger);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes on a click outside and stays open on a click inside", async () => {
    const user = userEvent.setup();
    render(<Panel />);

    await user.click(screen.getByRole("button", { name: "Abrir filtros" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    const campo = screen.getByLabelText("Buscar socio o socia");
    await user.click(campo);
    await user.type(campo, "valencia");
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Botón del fondo" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes when PopoverClose is pressed", async () => {
    const user = userEvent.setup();
    render(<Panel />);

    await user.click(screen.getByRole("button", { name: "Abrir filtros" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Descartar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("has no axe violations while open", async () => {
    const user = userEvent.setup();
    const { baseElement } = render(<Panel />);

    await user.click(screen.getByRole("button", { name: "Abrir filtros" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    // El popover abierto vive en el portal de Radix, dentro de baseElement
    // (document.body), no en el contenedor de render: se audita baseElement.
    const container = baseElement;
    expect(await axe(container)).toHaveNoViolations();
  });
});
