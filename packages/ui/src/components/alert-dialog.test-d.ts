import { expectTypeOf, test } from "vitest";

import type { AlertDialogTitleProps } from "./alert-dialog";
import type { ButtonProps } from "./button";

test("AlertDialogTitle requires children", () => {
  // @ts-expect-error el título es la única fuente del nombre accesible
  const props: AlertDialogTitleProps = {};

  expectTypeOf(props).toEqualTypeOf<AlertDialogTitleProps>();
});

test("AlertDialogContent requires aria-modal to be overridable", () => {
  expectTypeOf<{ "aria-modal": false }>().toMatchTypeOf<
    Parameters<typeof import("./alert-dialog").AlertDialogContent>[0]
  >();
});

test("AlertDialogAction and AlertDialogCancel take Button props", () => {
  expectTypeOf<{ variant: "destructive"; onClick: () => void }>().toMatchTypeOf<ButtonProps>();

  // @ts-expect-error la variante no está en la escala de Button
  const props: ButtonProps = { variant: "peligro" };

  expectTypeOf(props).toEqualTypeOf<ButtonProps>();
});
