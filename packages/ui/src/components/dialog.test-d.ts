import { expectTypeOf, test } from "vitest";

import type { DialogContentProps, DialogContentSize, DialogTitleProps } from "./dialog";

test("DialogTitle requires children", () => {
  // @ts-expect-error el título es la única fuente del nombre accesible
  const props: DialogTitleProps = {};

  expectTypeOf(props).toEqualTypeOf<DialogTitleProps>();
});

test("DialogContent sizes are the four documented values", () => {
  expectTypeOf<DialogContentSize>().toEqualTypeOf<"sm" | "default" | "lg" | "full">();
  expectTypeOf<{ size: "full" }>().toMatchTypeOf<DialogContentProps>();
  expectTypeOf<{ size: "sm"; showCloseButton: false }>().toMatchTypeOf<DialogContentProps>();

  // @ts-expect-error el tamaño no está en la escala
  const props: DialogContentProps = { size: "xl" };

  expectTypeOf(props).toEqualTypeOf<DialogContentProps>();
});
