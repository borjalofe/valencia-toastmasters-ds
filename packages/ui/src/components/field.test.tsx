import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { InputHTMLAttributes } from "react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  useFieldControl,
} from "./field";
import { Input } from "./input";

function Control(props: InputHTMLAttributes<HTMLInputElement>) {
  const control = useFieldControl();
  return <Input {...control} {...props} />;
}

const PART_NAMES = [
  "Field",
  "FieldLabel",
  "FieldDescription",
  "FieldError",
  "FieldGroup",
  "FieldSet",
  "FieldLegend",
  "FieldSeparator",
  "FieldContent",
  "FieldTitle",
] as const;

describe("Field", () => {
  it("re-exports the ten parts from the package index", () => {
    for (const name of PART_NAMES) {
      expect(typeof ui[name], name).toBe("function");
    }
  });

  it("renders every part with its own data-slot", () => {
    const { container } = render(
      <FieldSet>
        <FieldLegend>Datos de contacto</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldContent>
              <FieldTitle>Correo</FieldTitle>
            </FieldContent>
            <FieldLabel>Correo electrónico</FieldLabel>
            <Control />
            <FieldDescription>Lo usamos solo para avisarte.</FieldDescription>
            <FieldSeparator />
          </Field>
        </FieldGroup>
      </FieldSet>,
    );

    for (const slot of [
      "field",
      "field-label",
      "field-description",
      "field-group",
      "field-set",
      "field-legend",
      "field-separator",
      "field-content",
      "field-title",
    ]) {
      expect(container.querySelector(`[data-slot='${slot}']`), slot).not.toBeNull();
    }

    render(
      <Field>
        <FieldLabel>Correo</FieldLabel>
        <Control />
        <FieldError>El correo no es válido.</FieldError>
      </Field>,
    );

    expect(document.querySelector("[data-slot='field-error']")).not.toBeNull();
  });

  it("announces the error, marks the control invalid and describes it with description and error", () => {
    render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
        <FieldDescription>Lo usamos solo para avisarte.</FieldDescription>
        <FieldError>El correo no es válido.</FieldError>
      </Field>,
    );

    const alert = screen.getByRole("alert");
    const description = screen.getByText("Lo usamos solo para avisarte.");
    const control = screen.getByRole("textbox", { name: /Correo electrónico/ });

    expect(alert).toHaveTextContent("El correo no es válido.");
    expect(control).toHaveAttribute("aria-invalid", "true");
    expect(control).toHaveAttribute("aria-describedby", `${description.id} ${alert.id}`);
    expect(description.id).not.toBe("");
    expect(alert.id).not.toBe("");
    expect(control).toHaveAccessibleDescription(
      "Lo usamos solo para avisarte. El correo no es válido.",
    );
  });

  it("describes the control with the description only when there is no error", () => {
    render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
        <FieldDescription>Lo usamos solo para avisarte.</FieldDescription>
      </Field>,
    );

    const description = screen.getByText("Lo usamos solo para avisarte.");
    const control = screen.getByRole("textbox", { name: /Correo electrónico/ });

    expect(control).toHaveAttribute("aria-describedby", description.id);
    expect(control).not.toHaveAttribute("aria-invalid");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("leaves the control without aria-describedby when there is no description and no error", () => {
    render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
      </Field>,
    );

    const control = screen.getByRole("textbox", { name: /Correo electrónico/ });

    expect(control).not.toHaveAttribute("aria-describedby");
    expect(control).not.toHaveAttribute("aria-invalid");
  });

  it("focuses the control when the label is clicked and matches the generated id", async () => {
    const user = userEvent.setup();
    render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
      </Field>,
    );

    const control = screen.getByRole("textbox", { name: /Correo electrónico/ });
    const label = screen.getByText("Correo electrónico");

    expect(label).toHaveAttribute("for", control.id);
    expect(control.id).not.toBe("");

    await user.click(label);

    expect(control).toHaveFocus();
  });

  it("marks the root with data-invalid and paints error and description with their tokens", () => {
    const { container, unmount } = render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
        <FieldDescription>Lo usamos solo para avisarte.</FieldDescription>
      </Field>,
    );

    const root = container.querySelector("[data-slot='field']");
    expect(root).not.toHaveAttribute("data-invalid");
    expect(screen.getByText("Lo usamos solo para avisarte.")).toHaveClass("text-muted-foreground");
    unmount();

    const withError = render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
        <FieldError>El correo no es válido.</FieldError>
      </Field>,
    );

    expect(withError.container.querySelector("[data-slot='field']")).toHaveAttribute(
      "data-invalid",
      "true",
    );
    expect(screen.getByRole("alert")).toHaveClass("text-destructive");
  });

  it("resolves the error text from errors and from a message function", () => {
    const { unmount } = render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
        <FieldError errors={[{ message: "El correo no es válido." }]} />
      </Field>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("El correo no es válido.");
    unmount();

    render(
      <Field>
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
        <FieldError
          errors={[{ message: "Formato" }, { message: "Longitud" }]}
          message={(errors) => `${errors.length} errores en el campo`}
        />
      </Field>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("2 errores en el campo");
  });

  it("exposes the orientation on the root and in its classes", () => {
    const { container, unmount } = render(
      <Field orientation="horizontal">
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
      </Field>,
    );
    const horizontal = container.querySelector("[data-slot='field']");
    expect(horizontal).toHaveAttribute("data-orientation", "horizontal");
    expect(horizontal).toHaveClass("flex-row");
    unmount();

    const responsive = render(
      <Field orientation="responsive">
        <FieldLabel>Correo electrónico</FieldLabel>
        <Control />
      </Field>,
    );
    expect(responsive.container.querySelector("[data-slot='field']")).toHaveClass("md:flex-row");
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <FieldSet>
        <FieldLegend>Datos de contacto</FieldLegend>
        <FieldGroup>
          <Field>
            <FieldLabel>Correo electrónico</FieldLabel>
            <Control />
            <FieldDescription>Lo usamos solo para avisarte.</FieldDescription>
            <FieldError>El correo no es válido.</FieldError>
          </Field>
        </FieldGroup>
      </FieldSet>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
