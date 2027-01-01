import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import * as ui from "../index";
import { Button } from "./button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu";

const PARTES = [
  "DropdownMenu",
  "DropdownMenuTrigger",
  "DropdownMenuPortal",
  "DropdownMenuContent",
  "DropdownMenuGroup",
  "DropdownMenuItem",
  "DropdownMenuCheckboxItem",
  "DropdownMenuRadioGroup",
  "DropdownMenuRadioItem",
  "DropdownMenuLabel",
  "DropdownMenuSeparator",
  "DropdownMenuSub",
  "DropdownMenuSubTrigger",
  "DropdownMenuSubContent",
  "DropdownMenuShortcut",
] as const;

function Menu({
  onSelect,
  variant = "default",
  completo = false,
}: {
  onSelect?: () => void;
  variant?: "default" | "destructive";
  completo?: boolean;
}) {
  const [avisar, setAvisar] = useState(false);
  const [periodicidad, setPeriodicidad] = useState("semanal");

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">Acciones</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Reunión</DropdownMenuLabel>
          <DropdownMenuGroup>
            <DropdownMenuItem onSelect={onSelect}>
              Editar
              <DropdownMenuShortcut>Ctrl+E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>Duplicar</DropdownMenuItem>
            <DropdownMenuItem>Eliminar</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          {completo ? (
            <>
              <DropdownMenuCheckboxItem checked={avisar} onCheckedChange={setAvisar}>
                Avisar por correo
              </DropdownMenuCheckboxItem>
              <DropdownMenuRadioGroup value={periodicidad} onValueChange={setPeriodicidad}>
                <DropdownMenuRadioItem value="semanal">Semanal</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mensual">Mensual</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Compartir</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Por correo</DropdownMenuItem>
                  <DropdownMenuItem>Por enlace</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuItem disabled>Archivar</DropdownMenuItem>
            </>
          ) : null}
          <DropdownMenuItem variant={variant}>Descartar</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="tertiary">Siguiente parada</Button>
    </div>
  );
}

async function abrirConTeclado(user: ReturnType<typeof userEvent.setup>, tecla: string) {
  const trigger = screen.getByRole("button", { name: "Acciones" });
  if (document.activeElement !== trigger) {
    await user.tab();
  }
  expect(trigger).toHaveFocus();
  await user.keyboard(tecla);
  return screen.findByRole("menu");
}

async function enfocado(
  nombre: string | RegExp,
  rol: "menuitem" | "menuitemcheckbox" | "menuitemradio" = "menuitem",
) {
  const item = screen.getByRole(rol, { name: nombre });
  await waitFor(() => {
    expect(item).toHaveFocus();
  });
  return item;
}

describe("DropdownMenu", () => {
  it("se re-exporta desde el barril y marca con data-slot cada parte que renderiza DOM", async () => {
    for (const parte of PARTES) {
      expect(ui[parte]).toBeDefined();
    }

    const user = userEvent.setup();
    render(<Menu completo />);

    await abrirConTeclado(user, "{Enter}");

    const slots = new Set(
      Array.from(document.querySelectorAll("[data-slot]")).map((el) =>
        el.getAttribute("data-slot"),
      ),
    );
    for (const slot of [
      "dropdown-menu-trigger",
      "dropdown-menu-content",
      "dropdown-menu-label",
      "dropdown-menu-group",
      "dropdown-menu-item",
      "dropdown-menu-separator",
      "dropdown-menu-shortcut",
      "dropdown-menu-checkbox-item",
      "dropdown-menu-radio-group",
      "dropdown-menu-radio-item",
      "dropdown-menu-sub-trigger",
    ]) {
      expect(slots).toContain(slot);
    }
  });

  it("abre con Enter, Space o ArrowDown enfocando el primer ítem y recorre el ciclo con flechas, Home y End", async () => {
    const user = userEvent.setup();
    render(<Menu />);

    for (const tecla of ["{Enter}", " ", "{ArrowDown}"]) {
      await abrirConTeclado(user, tecla);
      await enfocado(/Editar/);

      await user.keyboard("{ArrowDown}");
      await enfocado("Duplicar");
      await user.keyboard("{ArrowDown}");
      await enfocado("Eliminar");
      await user.keyboard("{ArrowDown}");
      await enfocado("Descartar");
      await user.keyboard("{ArrowDown}");
      await enfocado(/Editar/);

      await user.keyboard("{ArrowUp}");
      await enfocado("Descartar");
      await user.keyboard("{ArrowUp}");
      await enfocado("Eliminar");

      await user.keyboard("{Home}");
      await enfocado(/Editar/);
      await user.keyboard("{End}");
      await enfocado("Descartar");

      await user.keyboard("{Escape}");
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      await waitFor(() => {
        expect(screen.getByRole("button", { name: "Acciones" })).toHaveFocus();
      });
    }
  });

  it("el typeahead salta de Eliminar a Editar al teclear la misma letra dos veces", async () => {
    const user = userEvent.setup();
    render(<Menu />);

    await abrirConTeclado(user, "{Enter}");
    await enfocado(/Editar/);

    await user.keyboard("e");
    await enfocado("Eliminar");

    await user.keyboard("e");
    await enfocado(/Editar/);
  });

  it("Enter activa el ítem enfocado una sola vez y cierra el menú", async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<Menu onSelect={onSelect} />);

    await abrirConTeclado(user, "{Enter}");
    await enfocado(/Editar/);
    await user.keyboard("{ArrowDown}");
    await enfocado("Duplicar");
    await user.keyboard("{ArrowUp}");
    await enfocado(/Editar/);
    await user.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Acciones" })).toHaveFocus();
    });
  });

  it("ArrowRight abre el submenú con el foco en su primer ítem y ArrowLeft vuelve al padre", async () => {
    const user = userEvent.setup();
    render(<Menu completo />);

    await abrirConTeclado(user, "{Enter}");
    const compartir = screen
      .getAllByRole("menuitem")
      .find((item) => item.textContent?.includes("Compartir"));
    expect(compartir).toBeDefined();

    compartir?.focus();
    await user.keyboard("{ArrowRight}");
    await enfocado("Por correo");
    expect(document.querySelector('[data-slot="dropdown-menu-sub-content"]')).toBeInTheDocument();

    await user.keyboard("{ArrowLeft}");
    await waitFor(() => {
      expect(compartir).toHaveFocus();
    });
  });

  it("marca la casilla y deja una sola opción del radiogrupo con aria-checked", async () => {
    const user = userEvent.setup();
    render(<Menu completo />);

    await abrirConTeclado(user, "{Enter}");
    await enfocado(/Editar/);

    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
    const casilla = await enfocado("Avisar por correo", "menuitemcheckbox");
    expect(casilla).toHaveAttribute("aria-checked", "false");
    await user.keyboard("{Enter}");
    expect(screen.getByRole("menuitemcheckbox", { name: "Avisar por correo" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menu")).toBeInTheDocument();

    await user.keyboard("{ArrowDown}");
    await enfocado("Semanal", "menuitemradio");
    expect(screen.getByRole("menuitemradio", { name: "Semanal" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "Mensual" })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await user.keyboard("{ArrowDown}{Enter}");
    expect(screen.getByRole("menuitemradio", { name: "Mensual" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "Semanal" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("la variante destructiva enlaza --destructive y el resaltado usa su par de tokens", async () => {
    const user = userEvent.setup();
    render(<Menu variant="destructive" />);

    await abrirConTeclado(user, "{Enter}");
    const descartar = screen.getByRole("menuitem", { name: "Descartar" });

    expect(descartar).toHaveAttribute("data-variant", "destructive");
    expect(descartar.className).toContain("text-destructive");
    expect(descartar.className).toContain("data-[highlighted]:bg-destructive");
    expect(descartar.className).toContain("data-[highlighted]:text-destructive-foreground");

    await user.keyboard("{End}");
    await enfocado("Descartar");
    expect(descartar).toHaveAttribute("data-highlighted");
  });

  it("el ítem deshabilitado pinta el texto con --muted-foreground", async () => {
    const user = userEvent.setup();
    render(<Menu completo />);
    await abrirConTeclado(user, "{Enter}");

    const archivar = screen.getByRole("menuitem", { name: "Archivar" });
    expect(archivar).toHaveAttribute("aria-disabled", "true");
    expect(archivar.className).toContain("data-[disabled]:text-muted-foreground");
  });

  it("no tiene violaciones de axe con el menú abierto", async () => {
    const user = userEvent.setup();
    const { container } = render(<Menu completo />);

    await abrirConTeclado(user, "{Enter}");

    expect(await axe(container)).toHaveNoViolations();
  });
});
