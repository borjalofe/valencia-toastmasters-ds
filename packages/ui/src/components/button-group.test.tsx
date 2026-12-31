import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Button } from "./button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group";

function Acciones({ onGuardar, onCancelar }: { onGuardar?: () => void; onCancelar?: () => void }) {
  return (
    <ButtonGroup aria-label="Acciones del formulario">
      <Button onClick={onGuardar}>Guardar</Button>
      <Button onClick={onCancelar}>Cancelar</Button>
    </ButtonGroup>
  );
}

describe("ButtonGroup", () => {
  it("renders a named group with data-slot on the root and both helpers", () => {
    render(
      <ButtonGroup aria-label="Acciones del formulario">
        <ButtonGroupText>Formato</ButtonGroupText>
        <ButtonGroupSeparator />
        <Button>Guardar</Button>
      </ButtonGroup>,
    );

    const group = screen.getByRole("group", { name: "Acciones del formulario" });
    expect(group).toHaveAttribute("data-slot", "button-group");
    expect(group).toHaveAttribute("role", "group");

    const text = screen.getByText("Formato");
    expect(text).toHaveAttribute("data-slot", "button-group-text");

    const separator = screen.getByRole("separator");
    expect(separator).toHaveAttribute("data-slot", "button-group-separator");
    expect(separator).toHaveAttribute("aria-orientation", "vertical");
  });

  it("joins the children into one row that never wraps", () => {
    render(<Acciones />);

    const group = screen.getByRole("group", { name: "Acciones del formulario" });
    expect(group.className).toContain("flex-nowrap");
    expect(group.className).toContain("overflow-x-auto");
    expect(group.className).toContain("p-[5px]");
    expect(group.className).toContain("[&>*]:rounded-none!");
    expect(group.className).toContain("[&>*:first-child]:rounded-l-md!");
    expect(group.className).toContain("[&>*:last-child]:rounded-r-md!");
    expect(group.className).toContain("[&>*:not(:first-child)]:-ms-px");
    expect(group.className).toContain("[&>*]:focus-visible:z-10");
    expect(group.className).toContain("[&>*]:focus-visible:outline-solid!");
    expect(group.className).toContain("[&>*]:focus-visible:outline-[3px]!");
    expect(group.className).toContain("[&>*]:focus-visible:outline-offset-2!");
    expect(group.className).toContain("[&>*]:focus-visible:ring-0!");
  });

  it("keeps the separator orientation it is given", () => {
    render(
      <ButtonGroup aria-label="Acciones del formulario">
        <Button>Guardar</Button>
        <ButtonGroupSeparator orientation="horizontal" />
      </ButtonGroup>,
    );

    const separator = screen.getByRole("separator");
    expect(separator).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("walks the buttons in DOM order with Tab and activates them with Enter and Space", async () => {
    const user = userEvent.setup();
    const onGuardar = vi.fn();
    const onCancelar = vi.fn();
    render(
      <>
        <button type="button">Antes</button>
        <Acciones onGuardar={onGuardar} onCancelar={onCancelar} />
        <button type="button">Después</button>
      </>,
    );

    const guardar = screen.getByRole("button", { name: "Guardar" });
    const cancelar = screen.getByRole("button", { name: "Cancelar" });

    await user.tab();
    expect(screen.getByRole("button", { name: "Antes" })).toHaveFocus();

    await user.tab();
    expect(guardar).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onGuardar).toHaveBeenCalledTimes(1);
    expect(onCancelar).not.toHaveBeenCalled();

    await user.tab();
    expect(cancelar).toHaveFocus();
    await user.keyboard(" ");
    expect(onCancelar).toHaveBeenCalledTimes(1);
    expect(onGuardar).toHaveBeenCalledTimes(1);

    await user.tab();
    expect(screen.getByRole("button", { name: "Después" })).toHaveFocus();
  });

  it("leaves the buttons independent: no pressed state and no arrow key navigation", async () => {
    const user = userEvent.setup();
    render(<Acciones />);

    const guardar = screen.getByRole("button", { name: "Guardar" });
    const cancelar = screen.getByRole("button", { name: "Cancelar" });
    expect(guardar).not.toHaveAttribute("aria-pressed");
    expect(cancelar).not.toHaveAttribute("aria-pressed");

    guardar.focus();
    await user.keyboard("{ArrowRight}");
    expect(guardar).toHaveFocus();
  });

  it("requires aria-label on the group at the type level", () => {
    const nameless = (
      // @ts-expect-error: ButtonGroup exige aria-label.
      <ButtonGroup>
        <Button>Guardar</Button>
      </ButtonGroup>
    );

    expect(nameless).toBeDefined();
  });

  it("has no accessible violations", async () => {
    const { container } = render(
      <div>
        <Acciones />
        <ButtonGroup aria-label="Formato">
          <ButtonGroupText>Formato</ButtonGroupText>
          <ButtonGroupSeparator />
          <Button variant="outline">Guardar</Button>
          <Button variant="outline" disabled>
            Cancelar
          </Button>
        </ButtonGroup>
        <ButtonGroup aria-label="Orientación horizontal">
          <Button size="sm">Uno</Button>
          <ButtonGroupSeparator orientation="horizontal" />
        </ButtonGroup>
      </div>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
