import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  REGEXP_ONLY_DIGITS,
} from "./input-otp";

function field(): HTMLInputElement {
  return screen.getByRole("textbox", { name: "Código de verificación" }) as HTMLInputElement;
}

function slotElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>("[data-slot='input-otp-slot']"));
}

/**
 * jsdom never emits `selectionchange`, which is the event the `input-otp`
 * package listens to for following the caret. The test dispatches it the way a
 * browser does after the arrow key moved the selection.
 */
function emitSelectionChange(): void {
  document.dispatchEvent(new Event("selectionchange"));
}

function slotIndexes(length: number): number[] {
  return Array.from({ length }, (_, position) => position);
}

function activeSlots(container: HTMLElement): number[] {
  return slotElements(container).flatMap((slot, index) =>
    slot.getAttribute("data-active") === "true" ? [index] : [],
  );
}

function ControlledField({
  length = 6,
  onChangeSpy,
}: {
  length?: number;
  onChangeSpy?: (value: string) => void;
}) {
  const [value, setValue] = useState("");
  return (
    <InputOTP
      aria-label="Código de verificación"
      maxLength={length}
      pattern={REGEXP_ONLY_DIGITS}
      value={value}
      onChange={(next) => {
        onChangeSpy?.(next);
        setValue(next);
      }}
    >
      <InputOTPGroup>
        {slotIndexes(length).map((slotNumber) => (
          <InputOTPSlot key={slotNumber} index={slotNumber} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}

describe("InputOTP", () => {
  it("re-exports the four parts and the digits pattern from the package index", () => {
    for (const name of [
      "InputOTP",
      "InputOTPGroup",
      "InputOTPSlot",
      "InputOTPSeparator",
      "REGEXP_ONLY_DIGITS",
    ]) {
      expect(ui).toHaveProperty(name);
    }
  });

  it("fills the six slots when six digits are typed and reports the whole value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<ControlledField onChangeSpy={onChange} />);

    await user.type(field(), "123456");

    expect(onChange).toHaveBeenLastCalledWith("123456");
    expect(slotElements(container).map((slot) => slot.textContent)).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
    ]);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("fills all six slots with a single onChange when the code is pasted once", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<ControlledField onChangeSpy={onChange} />);

    await user.click(field());
    await user.paste("123456");

    expect(slotElements(container).map((slot) => slot.textContent)).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
    ]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("123456");
  });

  it("moves data-active with ArrowLeft and ArrowRight and walks back with Backspace", async () => {
    const user = userEvent.setup();
    const { container } = render(<ControlledField />);

    const input = field();
    await user.type(input, "123");

    // The caret waits in the fourth slot, the next one to fill.
    await waitFor(() => expect(activeSlots(container)).toEqual([3]));

    await user.keyboard("{ArrowLeft}");
    emitSelectionChange();
    await waitFor(() => expect(activeSlots(container)).toEqual([2]));

    await user.keyboard("{ArrowRight}");
    emitSelectionChange();
    await waitFor(() => expect(activeSlots(container)).toEqual([3]));

    await user.keyboard("{Backspace}");

    expect(input).toHaveValue("12");
    expect(slotElements(container)[2].textContent).toBe("");
    await waitFor(() => expect(activeSlots(container)).toEqual([2]));
  });

  it("exposes the accessible name and the one-time-code hints on the real input", () => {
    const { container } = render(
      <InputOTP
        aria-label="Código de verificación"
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        aria-describedby="codigo-ayuda"
      >
        <InputOTPGroup>
          {slotIndexes(6).map((slotNumber) => (
            <InputOTPSlot key={slotNumber} index={slotNumber} />
          ))}
        </InputOTPGroup>
      </InputOTP>,
    );

    const input = field();

    expect(input).toHaveAccessibleName("Código de verificación");
    expect(input).toHaveAttribute("autocomplete", "one-time-code");
    expect(input).toHaveAttribute("inputmode", "numeric");
    expect(input).toHaveAttribute("maxlength", "6");
    expect(input).toHaveAttribute("pattern", REGEXP_ONLY_DIGITS);
    expect(input).toHaveAttribute("aria-describedby", "codigo-ayuda");
    expect(container.querySelector("[data-slot='input-otp']")).not.toBeNull();
  });

  it("ignores a letter when the digits pattern is set", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ControlledField onChangeSpy={onChange} />);

    const input = field();
    await user.type(input, "a");

    expect(input).toHaveValue("");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("marks the root invalid and keeps the described announcement on the input", async () => {
    const { container } = render(
      <>
        <InputOTP
          aria-label="Código de verificación"
          aria-describedby="codigo-faltante"
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          invalid
          value="12"
        >
          <InputOTPGroup>
            {slotIndexes(3).map((slotNumber) => (
              <InputOTPSlot key={slotNumber} index={slotNumber} />
            ))}
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            {slotIndexes(3).map((slotNumber) => (
              <InputOTPSlot key={slotNumber + 3} index={slotNumber + 3} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <p id="codigo-faltante">El código tiene seis dígitos.</p>
      </>,
    );

    const root = container.querySelector("[data-slot='input-otp']");
    const input = field();

    expect(root).toHaveAttribute("data-invalid", "true");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("El código tiene seis dígitos.");
    expect(container.querySelector("[data-slot='input-otp-separator']")?.tagName).toBe("HR");
    expect(slotElements(container)).toHaveLength(6);
    expect(slotElements(container)[0].className).toContain(
      "group-data-[invalid=true]/otp:border-destructive",
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("publishes data-disabled and mutes the slots when disabled", () => {
    const { container } = render(
      <InputOTP
        aria-label="Código de verificación"
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        disabled
      >
        <InputOTPGroup>
          {slotIndexes(6).map((slotNumber) => (
            <InputOTPSlot key={slotNumber} index={slotNumber} />
          ))}
        </InputOTPGroup>
      </InputOTP>,
    );

    const root = container.querySelector("[data-slot='input-otp']");
    const slot = slotElements(container)[0];

    expect(field()).toBeDisabled();
    expect(root).toHaveAttribute("data-disabled", "true");
    expect(slot.className).toContain("group-data-[disabled=true]/otp:bg-muted");
    expect(slot.className).toContain("group-data-[disabled=true]/otp:text-muted-foreground");
  });

  it("rejects an out-of-range slot index", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() =>
      render(
        <InputOTP aria-label="Código de verificación" maxLength={4}>
          <InputOTPGroup>
            <InputOTPSlot index={7} />
          </InputOTPGroup>
        </InputOTP>,
      ),
    ).toThrow("InputOTPSlot index is out of range");

    consoleError.mockRestore();
  });
});
