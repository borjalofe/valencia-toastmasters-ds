import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Label } from "./label";
import { Switch } from "./switch";

function RecordatoriosSwitch({ defaultChecked }: { defaultChecked?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <Switch id="recordatorios" defaultChecked={defaultChecked} />
      <Label htmlFor="recordatorios">Recibir recordatorios</Label>
    </div>
  );
}

describe("Switch", () => {
  it("renders a switch with data-slot and starts unchecked", async () => {
    const { container } = render(<RecordatoriosSwitch />);

    const control = screen.getByRole("switch", { name: "Recibir recordatorios" });
    expect(control).toHaveAttribute("data-slot", "switch");
    expect(control).toHaveAttribute("aria-checked", "false");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("toggles aria-checked with a click and with Space", async () => {
    const user = userEvent.setup();
    render(<RecordatoriosSwitch />);

    const control = screen.getByRole("switch", { name: "Recibir recordatorios" });
    expect(control).toHaveAttribute("aria-checked", "false");

    await user.click(control);
    expect(control).toHaveAttribute("aria-checked", "true");

    expect(control).toHaveFocus();
    await user.keyboard(" ");
    expect(control).toHaveAttribute("aria-checked", "false");

    await user.keyboard(" ");
    expect(control).toHaveAttribute("aria-checked", "true");
  });

  it("sizes the root at size-11 with a 40x24 track and a 16 px travelling thumb", () => {
    render(<RecordatoriosSwitch defaultChecked />);

    const control = screen.getByRole("switch", { name: "Recibir recordatorios" });
    expect(control.className).toContain("size-11");

    const track = control.querySelector("[data-slot='switch-track']");
    expect(track?.className).toContain("h-6");
    expect(track?.className).toContain("w-10");
    expect(track?.className).toContain("bg-[var(--brand-surface-500)]");
    expect(track?.className).toContain("group-data-[state=checked]:bg-primary");
    expect(track?.className).toContain("group-focus-visible:ring-ring/50");
    expect(track?.className).toContain("group-data-[disabled]:bg-muted");

    const thumb = control.querySelector("[data-slot='switch-thumb']");
    expect(thumb?.className).toContain("size-4");
    expect(thumb?.className).toContain("bg-[var(--brand-ink-900)]");
    expect(thumb?.className).toContain("data-[state=checked]:translate-x-4");
    expect(thumb?.className).toContain("group-data-[state=checked]:bg-primary-foreground");
    expect(thumb?.className).toContain("group-data-[disabled]:bg-muted-foreground");
    expect(originalClassName(thumb)).not.toContain("opacity-");
  });

  it("takes the name from a Label htmlFor and stays axe clean", async () => {
    const { container } = render(
      <div className="flex items-center gap-2">
        <Switch id="recordatorios" aria-describedby="recordatorios-ayuda" />
        <Label htmlFor="recordatorios">Recibir recordatorios</Label>
        <span id="recordatorios-ayuda">Un correo antes de cada reunión.</span>
      </div>,
    );

    expect(screen.getByRole("switch", { name: "Recibir recordatorios" })).toBeDefined();
    expect(await axe(container)).toHaveNoViolations();
  });
});

function originalClassName(element: Element | null): string {
  return element?.getAttribute("class") ?? "";
}
