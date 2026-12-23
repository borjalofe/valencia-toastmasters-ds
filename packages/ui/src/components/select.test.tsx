import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select";

/**
 * Radix Select opens from a pointer event and measures the popup with
 * ResizeObserver and scrollIntoView; jsdom ships none of those, so the suite
 * installs the smallest stubs that let the real Radix behavior run.
 */
beforeAll(() => {
  Element.prototype.hasPointerCapture = vi.fn(() => false);
  Element.prototype.setPointerCapture = vi.fn();
  Element.prototype.releasePointerCapture = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

function FruitSelect({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger aria-label="Fruta">
        <SelectValue placeholder="Elegí una fruta" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="manzana">Manzana</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="cereza" disabled>
          Cereza
        </SelectItem>
        <SelectSeparator />
        <SelectItem value="durazno">Durazno</SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("renders a closed trigger with aria-expanded false, data-slot and no axe violations", async () => {
    const { container } = render(<FruitSelect />);

    const trigger = screen.getByRole("combobox", { name: "Fruta" });
    expect(trigger).toHaveAttribute("data-slot", "select-trigger");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("re-exports the five parts and stamps data-slot on the rendered ones", async () => {
    const user = userEvent.setup();
    expect(typeof Select).toBe("function");
    expect(typeof SelectTrigger).toBe("function");
    expect(typeof SelectContent).toBe("function");
    expect(typeof SelectItem).toBe("function");
    expect(typeof SelectSeparator).toBe("function");

    render(<FruitSelect />);
    const trigger = screen.getByRole("combobox", { name: "Fruta" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    const option = await screen.findByRole("option", { name: "Manzana" });
    expect(option).toHaveAttribute("data-slot", "select-item");
    const listbox = screen.getByRole("listbox");
    const popup = listbox.closest("[data-slot='select-content']");
    expect(popup).not.toBeNull();
    expect(document.querySelector("[data-slot='select-separator']")).not.toBeNull();
  });

  it("moves the highlight with ArrowDown, skips the disabled item and selects with Enter", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<FruitSelect onValueChange={onValueChange} />);

    const trigger = screen.getByRole("combobox", { name: "Fruta" });
    await user.click(trigger);
    await screen.findByRole("option", { name: "Banana" });

    // Opening highlights the first enabled item; each ArrowDown moves to the
    // next enabled one, so the disabled Cereza is skipped.
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");

    expect(onValueChange).toHaveBeenCalledWith("durazno");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveTextContent("Durazno");
  });

  it("closes with Escape without changing the value and jumps with Home and End", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<FruitSelect onValueChange={onValueChange} />);

    const trigger = screen.getByRole("combobox", { name: "Fruta" });
    await user.click(trigger);
    await screen.findByRole("option", { name: "Elegí una fruta" }).catch(() => undefined);

    await user.keyboard("{ArrowDown}{Escape}");
    expect(onValueChange).not.toHaveBeenCalled();
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    await screen.findByRole("option", { name: "Manzana" });
    await user.keyboard("{End}{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("durazno");

    await user.click(trigger);
    await screen.findByRole("option", { name: "Manzana" });
    await user.keyboard("{Home}{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("manzana");
  });

  it("never selects a disabled item", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<FruitSelect onValueChange={onValueChange} />);

    const trigger = screen.getByRole("combobox", { name: "Fruta" });
    await user.click(trigger);
    const cereza = await screen.findByRole("option", { name: "Cereza" });
    expect(cereza).toHaveAttribute("data-disabled");

    await user.click(cereza);
    await user.keyboard("{Enter}");
    expect(onValueChange).not.toHaveBeenCalledWith("cereza");
  });
});
