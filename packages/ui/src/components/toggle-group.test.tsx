import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

function FormatoSimple({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <ToggleGroup type="single" aria-label="Formato" onValueChange={onValueChange}>
      <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
      <ToggleGroupItem value="cursiva">Cursiva</ToggleGroupItem>
      <ToggleGroupItem value="subrayado">Subrayado</ToggleGroupItem>
    </ToggleGroup>
  );
}

/**
 * Radix defers the roving-focus move with a zero-delay timeout
 * (radix-ui/primitives issue 4094), so the key stays held across a tick like a
 * human press instead of releasing before the focus move runs.
 */
async function pressArrow(
  user: ReturnType<typeof userEvent.setup>,
  key: "ArrowRight" | "ArrowDown" | "ArrowLeft" | "ArrowUp" | "Home" | "End",
) {
  await user.keyboard(`{${key}>}`);
  await new Promise((resolve) => setTimeout(resolve, 20));
  await user.keyboard(`{/${key}}`);
}

describe("ToggleGroup", () => {
  it("renders a named group with data-slot on the root and every item", () => {
    render(<FormatoSimple />);

    const group = screen.getByRole("group", { name: "Formato" });
    expect(group).toHaveAttribute("data-slot", "toggle-group");
    expect(group).toHaveAttribute("role", "group");

    const negrita = screen.getByRole("button", { name: "Negrita" });
    expect(negrita).toHaveAttribute("data-slot", "toggle-group-item");
    expect(negrita).toHaveAttribute("aria-pressed", "false");
    expect(negrita).not.toHaveAttribute("aria-checked");
    expect(negrita).toHaveAttribute("data-state", "off");
  });

  it("selects one item at a time in single mode and clears it on a second click", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<FormatoSimple onValueChange={onValueChange} />);

    const negrita = screen.getByRole("button", { name: "Negrita" });
    const cursiva = screen.getByRole("button", { name: "Cursiva" });

    await user.click(negrita);
    expect(negrita).toHaveAttribute("aria-pressed", "true");
    expect(onValueChange).toHaveBeenLastCalledWith("negrita");

    await user.click(cursiva);
    expect(cursiva).toHaveAttribute("aria-pressed", "true");
    expect(negrita).toHaveAttribute("aria-pressed", "false");
    expect(
      screen
        .getAllByRole("button")
        .filter((button) => button.getAttribute("aria-pressed") === "true"),
    ).toHaveLength(1);
    expect(onValueChange).toHaveBeenLastCalledWith("cursiva");

    await user.click(cursiva);
    expect(cursiva).toHaveAttribute("aria-pressed", "false");
    expect(onValueChange).toHaveBeenLastCalledWith("");
  });

  it("keeps two items pressed in multiple mode and reports both values", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ToggleGroup type="multiple" aria-label="Formato" onValueChange={onValueChange}>
        <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
        <ToggleGroupItem value="cursiva">Cursiva</ToggleGroupItem>
      </ToggleGroup>,
    );

    const negrita = screen.getByRole("button", { name: "Negrita" });
    const cursiva = screen.getByRole("button", { name: "Cursiva" });

    await user.click(negrita);
    await user.click(cursiva);

    expect(negrita).toHaveAttribute("aria-pressed", "true");
    expect(cursiva).toHaveAttribute("aria-pressed", "true");
    expect(onValueChange).toHaveBeenLastCalledWith(["negrita", "cursiva"]);
  });

  it("keeps one tab stop inside the group and leaves it with a single Tab", async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Antes</button>
        <FormatoSimple />
        <button type="button">Después</button>
      </>,
    );

    const group = screen.getByRole("group", { name: "Formato" });

    await user.tab();
    expect(screen.getByRole("button", { name: "Antes" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("button", { name: "Negrita" })).toHaveFocus();
    expect(group.querySelectorAll('[tabindex="0"]')).toHaveLength(1);

    await user.tab();
    expect(screen.getByRole("button", { name: "Después" })).toHaveFocus();
  });

  it("moves focus with the arrow keys, Home and End and toggles with Enter and Space", async () => {
    const user = userEvent.setup();
    render(<FormatoSimple />);

    await user.tab();
    const negrita = screen.getByRole("button", { name: "Negrita" });
    const cursiva = screen.getByRole("button", { name: "Cursiva" });
    const subrayado = screen.getByRole("button", { name: "Subrayado" });
    expect(negrita).toHaveFocus();

    await pressArrow(user, "ArrowRight");
    expect(cursiva).toHaveFocus();
    await pressArrow(user, "ArrowDown");
    expect(subrayado).toHaveFocus();
    await pressArrow(user, "ArrowLeft");
    expect(cursiva).toHaveFocus();
    await pressArrow(user, "ArrowUp");
    expect(negrita).toHaveFocus();
    await pressArrow(user, "End");
    expect(subrayado).toHaveFocus();
    await pressArrow(user, "Home");
    expect(negrita).toHaveFocus();

    await user.keyboard(" ");
    expect(negrita).toHaveAttribute("aria-pressed", "true");

    await user.keyboard("{ArrowRight>}");
    await new Promise((resolve) => setTimeout(resolve, 20));
    await user.keyboard("{/ArrowRight}");
    expect(cursiva).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(cursiva).toHaveAttribute("aria-pressed", "true");
    expect(negrita).toHaveAttribute("aria-pressed", "false");
  });

  it("disables every item and ignores clicks and arrows when the group is disabled", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ToggleGroup type="single" aria-label="Formato" disabled onValueChange={onValueChange}>
        <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
        <ToggleGroupItem value="cursiva">Cursiva</ToggleGroupItem>
      </ToggleGroup>,
    );

    const negrita = screen.getByRole("button", { name: "Negrita" });
    const cursiva = screen.getByRole("button", { name: "Cursiva" });
    expect(negrita).toBeDisabled();
    expect(cursiva).toBeDisabled();

    await user.click(negrita);
    negrita.focus();
    await pressArrow(user, "ArrowRight");

    expect(negrita).toHaveAttribute("aria-pressed", "false");
    expect(cursiva).toHaveAttribute("aria-pressed", "false");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("joins items with spacing 0 and separates them with spacing 4 keeping all corners", () => {
    const { unmount } = render(
      <ToggleGroup type="single" aria-label="Formato">
        <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
        <ToggleGroupItem value="cursiva">Cursiva</ToggleGroupItem>
        <ToggleGroupItem value="subrayado">Subrayado</ToggleGroupItem>
      </ToggleGroup>,
    );

    const joined = screen.getByRole("group", { name: "Formato" });
    expect(joined).toHaveAttribute("data-spacing", "0");
    const primero = screen.getByRole("button", { name: "Negrita" });
    const medio = screen.getByRole("button", { name: "Cursiva" });
    const ultimo = screen.getByRole("button", { name: "Subrayado" });
    expect(primero.className).toContain("first:rounded-l-md!");
    expect(medio.className).toContain("rounded-none!");
    expect(medio.className).toContain("border-l");
    expect(medio.className).toContain("border-border");
    expect(ultimo.className).toContain("last:rounded-r-md!");

    unmount();

    render(
      <div>
        <ToggleGroup type="single" aria-label="Formato separado" spacing={4}>
          <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
          <ToggleGroupItem value="cursiva">Cursiva</ToggleGroupItem>
          <ToggleGroupItem value="subrayado">Subrayado</ToggleGroupItem>
        </ToggleGroup>
      </div>,
    );

    const separated = screen.getByRole("group", { name: "Formato separado" });
    expect(separated).toHaveAttribute("data-spacing", "4");
    expect(separated.style.gap).toBe("4px");
    for (const name of ["Negrita", "Cursiva", "Subrayado"]) {
      const item = screen.getByRole("button", { name });
      expect(item.className).toContain("rounded-md");
      expect(item.className).not.toContain("rounded-none!");
      expect(item.className).not.toContain("border-l");
    }
  });

  it("inherits variant and size from the group and lets an item override them", () => {
    render(
      <ToggleGroup type="single" aria-label="Formato" variant="outline" size="lg">
        <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
        <ToggleGroupItem value="cursiva" variant="default" size="sm">
          Cursiva
        </ToggleGroupItem>
      </ToggleGroup>,
    );

    const negrita = screen.getByRole("button", { name: "Negrita" });
    expect(negrita).toHaveAttribute("data-variant", "outline");
    expect(negrita).toHaveAttribute("data-size", "lg");
    expect(negrita.className).toContain("border-input");
    expect(negrita.className).toContain("px-5");

    const cursiva = screen.getByRole("button", { name: "Cursiva" });
    expect(cursiva).toHaveAttribute("data-variant", "default");
    expect(cursiva).toHaveAttribute("data-size", "sm");
    expect(cursiva.className).toContain("px-2.5");
  });

  it("requires aria-label on the group at the type level", () => {
    const nameless = (
      // @ts-expect-error: ToggleGroup exige aria-label.
      <ToggleGroup type="single">
        <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
      </ToggleGroup>
    );

    expect(nameless).toBeDefined();
  });

  it("has no accessible violations", async () => {
    const { container } = render(
      <div>
        <FormatoSimple />
        <ToggleGroup
          type="multiple"
          aria-label="Estilos"
          variant="outline"
          size="sm"
          spacing={4}
          defaultValue={["negrita"]}
        >
          <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
          <ToggleGroupItem value="cursiva">Cursiva</ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup type="single" aria-label="Deshabilitado" disabled>
          <ToggleGroupItem value="negrita">Negrita</ToggleGroupItem>
          <ToggleGroupItem value="cursiva">Cursiva</ToggleGroupItem>
        </ToggleGroup>
      </div>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
