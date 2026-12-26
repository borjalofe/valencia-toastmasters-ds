import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group";

/** Every class in the list that sets a height, so the suite can prove `min-h-11` is the only one. */
function heightClasses(className: string): string[] {
  return className
    .split(/\s+/)
    .filter((token) => /(^|:)-?h-/.test(token) && !token.includes("min-h-"));
}

describe("InputGroup", () => {
  it("re-exports the six parts from the package index", () => {
    for (const name of [
      "InputGroup",
      "InputGroupAddon",
      "InputGroupButton",
      "InputGroupInput",
      "InputGroupText",
      "InputGroupTextarea",
    ]) {
      expect(ui).toHaveProperty(name);
    }
  });

  it("renders every part with its data-slot and no axe violations", async () => {
    const { container } = render(
      <>
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Correo electrónico" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Limpiar</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea aria-label="Mensaje" />
        </InputGroup>
      </>,
    );

    expect(container.querySelectorAll("[data-slot='input-group']")).toHaveLength(2);
    expect(container.querySelector("[data-slot='input-group-addon']")).not.toBeNull();
    expect(container.querySelector("[data-slot='input-group-button']")).not.toBeNull();
    expect(container.querySelector("[data-slot='input-group-input']")).not.toBeNull();
    expect(container.querySelector("[data-slot='input-group-text']")).not.toBeNull();
    expect(container.querySelector("[data-slot='input-group-textarea']")).not.toBeNull();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("keeps the ring on the wrapper and cancels the one of the inner controls", () => {
    render(
      <InputGroup aria-label="Grupo de correo">
        <InputGroupAddon align="inline-start">
          <InputGroupText>@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Correo electrónico" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Aplicar</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );

    const wrapper = screen.getByLabelText("Grupo de correo");
    const input = screen.getByLabelText("Correo electrónico");
    const button = screen.getByRole("button", { name: "Aplicar" });

    expect(wrapper.className).toContain("focus-within:ring-[3px]");
    expect(wrapper.className).toContain("focus-within:ring-ring/50");
    expect(wrapper.className).toContain("focus-within:ring-offset-2");
    expect(wrapper.className).toContain("border-input");
    expect(wrapper.className).toContain("min-h-11");
    expect(wrapper.className).not.toContain("border-border");
    expect(heightClasses(wrapper.className)).toEqual([]);

    expect(input.className).toContain("border-0!");
    expect(input.className).toContain("ring-0!");
    expect(input.className).toContain("focus-visible:ring-0!");
    expect(button.className).toContain("focus-visible:ring-0!");
  });

  it("gives the addon separator --input and never --border", () => {
    render(
      <InputGroup>
        <InputGroupAddon align="inline-start" data-testid="inicio">
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Correo electrónico" />
        <InputGroupAddon align="inline-end" data-testid="fin">
          <InputGroupText>.es</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );

    const inicio = screen.getByTestId("inicio");
    const fin = screen.getByTestId("fin");

    expect(inicio.className).toContain("border-r");
    expect(inicio.className).toContain("border-input");
    expect(inicio.className).not.toContain("border-border");
    expect(fin.className).toContain("border-l");
    expect(fin.className).toContain("border-input");
    expect(fin.className).not.toContain("border-border");
  });

  it("puts the inline-start addon before the control and the inline-end addon after it", () => {
    render(
      <InputGroup>
        <InputGroupAddon align="inline-start" data-testid="inicio">
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Correo electrónico" />
        <InputGroupAddon align="inline-end" data-testid="fin">
          <InputGroupText>.es</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );

    const inicio = screen.getByTestId("inicio");
    const fin = screen.getByTestId("fin");
    const input = screen.getByLabelText("Correo electrónico");

    expect(inicio.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(input.compareDocumentPosition(fin) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("flags the root with data-invalid and keeps the focus ring", async () => {
    const { container } = render(
      <InputGroup data-testid="grupo">
        <InputGroupInput
          aria-label="Correo electrónico"
          aria-invalid="true"
          defaultValue="socia@"
        />
      </InputGroup>,
    );

    const wrapper = screen.getByTestId("grupo");
    const input = screen.getByLabelText("Correo electrónico");

    expect(wrapper).toHaveAttribute("data-invalid", "true");
    expect(wrapper.className).toContain("data-[invalid=true]:border-destructive");
    expect(wrapper.className).toContain("focus-within:ring-ring/50");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.className).toContain("aria-invalid:border-0!");
    expect(input.className).toContain("border-0!");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("leaves the root without data-invalid while the control is valid", () => {
    render(
      <InputGroup data-testid="grupo">
        <InputGroupInput aria-label="Correo electrónico" />
      </InputGroup>,
    );

    expect(screen.getByTestId("grupo")).not.toHaveAttribute("data-invalid");
  });

  it("paints --muted on the wrapper while disabled and cancels the control fill", () => {
    render(
      <InputGroup data-testid="grupo">
        <InputGroupAddon align="inline-start">
          <InputGroupText>@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Correo electrónico" disabled />
      </InputGroup>,
    );

    const wrapper = screen.getByTestId("grupo");
    const input = screen.getByLabelText("Correo electrónico");

    expect(input).toBeDisabled();
    expect(wrapper.className).toContain("has-[:disabled]:bg-muted");
    expect(wrapper.className).toContain("has-[:disabled]:text-muted-foreground");
    expect(input.className).toContain("disabled:bg-transparent!");
  });

  it("wraps Textarea under the same border and ring rule and keeps its own height", () => {
    render(
      <InputGroup data-testid="grupo">
        <InputGroupTextarea aria-label="Mensaje" />
      </InputGroup>,
    );

    const textarea = screen.getByLabelText("Mensaje");

    expect(textarea).toHaveAttribute("data-slot", "input-group-textarea");
    expect(textarea.className).toContain("border-0!");
    expect(textarea.className).toContain("ring-0!");
    expect(textarea.className).toContain("focus-visible:ring-0!");
    expect(textarea.className).toContain("min-h-22");
    expect(heightClasses(screen.getByTestId("grupo").className)).toEqual([]);
  });

  it("keeps the Button variants, narrows the size and fires its handler", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <InputGroup>
        <InputGroupInput aria-label="Correo electrónico" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="default" size="icon-xs" aria-label="Buscar" onClick={onClick}>
            Ir
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );

    const button = screen.getByRole("button", { name: "Buscar" });

    expect(button).toHaveAttribute("data-slot", "input-group-button");
    expect(button).toHaveAttribute("data-size", "icon-xs");
    expect(button.className).toContain("bg-primary");
    expect(button.className).toContain("size-6!");
    expect(button.className).toContain("focus-visible:ring-0!");

    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
