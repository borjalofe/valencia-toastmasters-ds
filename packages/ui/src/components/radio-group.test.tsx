import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Label } from "./label";
import { RadioGroup, RadioGroupItem } from "./radio-group";

function CanalRadio({ defaultValue = "llamada" }: { defaultValue?: string }) {
  return (
    <RadioGroup aria-label="Canal" defaultValue={defaultValue} name="canal">
      <div className="flex items-center gap-2">
        <RadioGroupItem id="canal-llamada" value="llamada" />
        <Label htmlFor="canal-llamada">Llamada</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="canal-correo" value="correo" />
        <Label htmlFor="canal-correo">Correo</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem id="canal-visita" value="visita" disabled />
        <Label htmlFor="canal-visita">Visita</Label>
      </div>
    </RadioGroup>
  );
}

/**
 * Radix defers the roving-focus move with a zero-delay timeout and only clicks
 * the item it focuses while the arrow key is still down (radix-ui/primitives
 * issue 4094). Holding the key across a tick reproduces a human press; a
 * zero-delay press releases the key first and leaves the selection behind.
 */
async function pressArrow(
  user: ReturnType<typeof userEvent.setup>,
  key: "ArrowDown" | "ArrowUp" | "End",
) {
  await user.keyboard(`{${key}>}`);
  await new Promise((resolve) => setTimeout(resolve, 20));
  await user.keyboard(`{/${key}}`);
}

describe("RadioGroup", () => {
  it("renders a radiogroup with data-slot and a named item per option", async () => {
    const { container } = render(<CanalRadio />);

    const group = screen.getByRole("radiogroup", { name: "Canal" });
    expect(group).toHaveAttribute("data-slot", "radio-group");
    expect(screen.getByRole("radio", { name: "Llamada" })).toHaveAttribute(
      "data-slot",
      "radio-group-item",
    );
    expect(screen.getByRole("radio", { name: "Llamada" })).toBeChecked();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("sizes the item root at size-11 with an 18 px circle and a --primary dot", () => {
    render(<CanalRadio />);

    const item = screen.getByRole("radio", { name: "Llamada" });
    expect(item.className).toContain("size-11");

    const circle = item.querySelector("[data-slot='radio-group-circle']");
    expect(circle?.className).toContain("size-[18px]");
    expect(circle?.className).toContain("border-input");
    expect(circle?.className).toContain("group-data-[state=checked]:border-primary");
    expect(circle?.className).toContain("group-focus-visible:ring-ring/50");
    expect(circle?.className).toContain("group-data-[disabled]:bg-muted");

    const dot = item.querySelector("[data-slot='radio-group-dot']");
    expect(dot?.className).toContain("bg-primary");
    expect(dot?.className).not.toContain("opacity-");
  });

  it("moves the focus and the selection with the arrow keys", async () => {
    const user = userEvent.setup();
    render(<CanalRadio />);

    const llamada = screen.getByRole("radio", { name: "Llamada" });
    const correo = screen.getByRole("radio", { name: "Correo" });

    await user.tab();
    expect(llamada).toHaveFocus();

    await pressArrow(user, "ArrowDown");
    expect(correo).toHaveFocus();
    expect(correo).toBeChecked();
    expect(llamada).not.toBeChecked();

    await pressArrow(user, "ArrowUp");
    expect(llamada).toHaveFocus();
    expect(llamada).toBeChecked();
  });

  it("enters and leaves the group in a single Tab stop", async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Antes</button>
        <CanalRadio />
        <button type="button">Después</button>
      </>,
    );

    await user.tab();
    expect(screen.getByRole("button", { name: "Antes" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("radio", { name: "Llamada" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("button", { name: "Después" })).toHaveFocus();
  });

  it("never focuses nor selects a disabled item and stays axe clean", async () => {
    const user = userEvent.setup();
    const { container } = render(<CanalRadio />);

    const visita = screen.getByRole("radio", { name: "Visita" });
    expect(visita).toBeDisabled();

    await user.tab();
    await user.keyboard("{End>60/}");
    await pressArrow(user, "ArrowDown");

    expect(visita).not.toHaveFocus();
    expect(visita).not.toBeChecked();
    expect(await axe(container)).toHaveNoViolations();
  });
});
