import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { Label } from "./label";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "./native-select";

function nativeSelect(): HTMLSelectElement {
  return screen.getByRole("combobox", { name: "Fruta" }) as HTMLSelectElement;
}

function root(container: HTMLElement): HTMLElement {
  const select = container.querySelector("select");
  const wrapper = select?.parentElement;
  if (!wrapper) {
    throw new Error("The native select has no wrapper.");
  }
  return wrapper;
}

function Field({
  defaultValue = "manzana",
  disabled = false,
  invalid = false,
  onChangeSpy,
}: {
  defaultValue?: string;
  disabled?: boolean;
  invalid?: boolean;
  onChangeSpy?: (value: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  return (
    <div>
      <Label htmlFor="native-select-fruta">Fruta</Label>
      <NativeSelect
        id="native-select-fruta"
        name="fruta"
        value={value}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onChange={(event) => {
          onChangeSpy?.(event.target.value);
          setValue(event.target.value);
        }}
      >
        <NativeSelectOption value="manzana">Manzana</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="durazno">Durazno</NativeSelectOption>
      </NativeSelect>
    </div>
  );
}

describe("NativeSelect", () => {
  it("re-exports the three parts and renders a real select with a decorative chevron", () => {
    for (const name of ["NativeSelect", "NativeSelectOption", "NativeSelectOptGroup"]) {
      expect(ui).toHaveProperty(name);
    }

    const { container } = render(<Field />);
    const select = container.querySelector("select");
    expect(select).toHaveAttribute("data-slot", "native-select");

    const chevron = container.querySelector("svg");
    expect(chevron).toHaveAttribute("aria-hidden", "true");
    expect(chevron?.getAttribute("class")).toContain("pointer-events-none");
  });

  it("takes the accessible name from the label and every option is a real option with value and text", () => {
    const { container } = render(<Field />);
    const select = nativeSelect();
    const options = Array.from(container.querySelectorAll("option"));

    expect(select).toHaveAccessibleName("Fruta");
    expect(options.map((option) => [option.value, option.textContent])).toEqual([
      ["manzana", "Manzana"],
      ["banana", "Banana"],
      ["durazno", "Durazno"],
    ]);
  });

  it("reflects the default value and reports the chosen option through onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Field defaultValue="banana" onChangeSpy={onChange} />);

    expect(nativeSelect().value).toBe("banana");

    await user.selectOptions(nativeSelect(), "durazno");

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith("durazno");
    expect(nativeSelect().value).toBe("durazno");
  });

  it("marks the root invalid and links the destructive border when aria-invalid is true", () => {
    const { container } = render(<Field invalid />);
    const wrapper = root(container);

    expect(wrapper).toHaveAttribute("data-invalid", "true");
    expect(wrapper.getAttribute("class")).toContain("data-[invalid=true]:border-destructive");
    expect(nativeSelect()).toHaveAttribute("aria-invalid", "true");
  });

  it("paints the muted pair and rejects changes while disabled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<Field disabled onChangeSpy={onChange} />);
    const wrapper = root(container);

    expect(wrapper).toHaveAttribute("data-disabled", "true");
    expect(wrapper.getAttribute("class")).toContain("data-[disabled=true]:bg-muted");
    expect(wrapper.getAttribute("class")).toContain("data-[disabled=true]:text-muted-foreground");
    expect(nativeSelect()).toBeDisabled();

    await user.selectOptions(nativeSelect(), "durazno").catch(() => undefined);

    expect(onChange).not.toHaveBeenCalled();
    expect(nativeSelect().value).toBe("manzana");
  });

  it("renders a real optgroup for NativeSelectOptGroup and closes with axe", async () => {
    const { container } = render(
      <div>
        <Label htmlFor="native-select-fruta">Fruta</Label>
        <NativeSelect id="native-select-fruta" name="fruta" defaultValue="limon">
          <NativeSelectOptGroup label="Cítricos">
            <NativeSelectOption value="limon">Limón</NativeSelectOption>
            <NativeSelectOption value="naranja">Naranja</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </div>,
    );

    const group = container.querySelector("optgroup");
    expect(group).toHaveAttribute("data-slot", "native-select-optgroup");
    expect(group).toHaveAttribute("label", "Cítricos");

    expect(await axe(container)).toHaveNoViolations();
  });
});
