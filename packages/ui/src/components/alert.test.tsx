import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Alert, AlertDescription, AlertTitle } from "./alert";

const VARIANTS = [
  { variant: "info", role: "status", tokens: ["bg-info-surface", "text-info-surface-foreground"] },
  {
    variant: "success",
    role: "status",
    tokens: ["bg-success-surface", "text-success-surface-foreground"],
  },
  { variant: "warning", role: "status", tokens: ["bg-warning", "text-warning-foreground"] },
  {
    variant: "destructive",
    role: "alert",
    tokens: ["border-destructive", "text-destructive"],
  },
] as const;

describe("Alert", () => {
  it.each(VARIANTS)(
    "$variant renders role $role with its token pair",
    ({ variant, role, tokens }) => {
      render(
        <Alert variant={variant}>
          <AlertTitle>Aviso</AlertTitle>
          <AlertDescription>Texto de apoyo.</AlertDescription>
        </Alert>,
      );

      const alert = screen.getByRole(role);
      expect(alert).toHaveAttribute("data-slot", "alert");
      for (const token of tokens) {
        expect(alert.className).toContain(token);
      }
      expect(screen.getByText("Aviso")).toHaveAttribute("data-slot", "alert-title");
      expect(screen.getByText("Texto de apoyo.")).toHaveAttribute("data-slot", "alert-description");
    },
  );

  it("defaults to the info variant and its status role", () => {
    render(<Alert>Sin variante.</Alert>);

    expect(screen.getByRole("status").className).toContain("bg-info-surface");
  });

  it("renders the icon as an image named by iconLabel", () => {
    render(
      <Alert variant="warning" icon={<svg viewBox="0 0 16 16" />} iconLabel="Advertencia">
        <AlertDescription>Cierra el formulario antes de salir.</AlertDescription>
      </Alert>,
    );

    const icon = screen.getByRole("img", { name: "Advertencia" });
    expect(icon).toHaveAttribute("data-slot", "alert-icon");
    expect(icon.querySelector("svg")).not.toBeNull();
  });

  for (const { variant } of VARIANTS) {
    it(`${variant} stays axe clean, with and without an icon`, async () => {
      const { container } = render(
        <>
          <Alert variant={variant}>
            <AlertTitle>Aviso</AlertTitle>
            <AlertDescription>Texto de apoyo.</AlertDescription>
          </Alert>
          <Alert variant={variant} icon={<svg viewBox="0 0 16 16" />} iconLabel="Aviso">
            <AlertDescription>Con icono.</AlertDescription>
          </Alert>
        </>,
      );

      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
