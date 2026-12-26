import { zodResolver } from "@hookform/resolvers/zod";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { z } from "zod";
import * as ui from "../index";
import { Button } from "./button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";
import { Input } from "./input";

const contactSchema = z.object({
  email: z.email("El correo no tiene un formato válido."),
});

type ContactValues = z.infer<typeof contactSchema>;

function ContactForm({ onSubmit }: { onSubmit: (values: ContactValues) => void }) {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { email: "" },
  });

  return (
    <Form form={form} onSubmit={form.handleSubmit(onSubmit)}>
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Correo electrónico</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FormDescription>Lo usamos solo para avisarte.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <Button type="submit">Enviar</Button>
    </Form>
  );
}

describe("Form", () => {
  it("re-exports the seven parts from the package index", () => {
    for (const name of [
      "Form",
      "FormField",
      "FormItem",
      "FormLabel",
      "FormControl",
      "FormDescription",
      "FormMessage",
    ] as const) {
      expect(typeof ui[name], name).toBe("function");
    }
  });

  it("renders the form with its data-slot and the parts of the composition", () => {
    const { container } = render(<ContactForm onSubmit={vi.fn()} />);

    for (const slot of ["form", "form-item", "form-label", "form-control", "form-description"]) {
      expect(container.querySelector(`[data-slot='${slot}']`), slot).not.toBeNull();
    }
    expect(container.querySelector("[data-slot='form']")).toHaveAttribute("novalidate");
  });

  it("shows the schema message as an alert and describes the control with it when the field is empty", async () => {
    const user = userEvent.setup();
    render(<ContactForm onSubmit={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Enviar" }));

    const alert = await screen.findByRole("alert");
    const control = screen.getByRole("textbox", { name: /Correo electrónico/ });
    const description = screen.getByText("Lo usamos solo para avisarte.");

    expect(alert).toHaveTextContent("El correo no tiene un formato válido.");
    expect(alert).toHaveAttribute("data-slot", "form-message");
    expect(control).toHaveAttribute("aria-invalid", "true");
    expect(control).toHaveAttribute("aria-describedby", `${description.id} ${alert.id}`);
    expect(control).toHaveAccessibleDescription(`${description.textContent} ${alert.textContent}`);
  });

  it("submits the parsed values with no alert when the field is valid", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    await user.type(
      screen.getByRole("textbox", { name: /Correo electrónico/ }),
      "socia@ejemplo.com",
    );
    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(screen.queryByRole("alert")).toBeNull();

    await vi.waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit).toHaveBeenCalledWith({ email: "socia@ejemplo.com" }, expect.anything());
  });

  it("names the control with the id generated for FormControl when the label is clicked", async () => {
    const user = userEvent.setup();
    render(<ContactForm onSubmit={vi.fn()} />);

    const control = screen.getByRole("textbox", { name: /Correo electrónico/ });
    const label = screen.getByText("Correo electrónico");

    expect(control.id).not.toBe("");
    expect(label).toHaveAttribute("for", control.id);
    expect(control).not.toHaveAttribute("aria-invalid");

    await user.click(label);

    expect(control).toHaveFocus();
  });

  it("has no axe violations in the error state", async () => {
    const { container } = render(<ContactForm onSubmit={vi.fn()} />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Enviar" }));
    await screen.findByRole("alert");

    expect(await axe(container)).toHaveNoViolations();
  });
});
