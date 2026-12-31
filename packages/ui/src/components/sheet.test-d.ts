import { expectTypeOf, test } from "vitest";

import type { SheetContentProps, SheetSide, SheetTitleProps } from "./sheet";

test("SheetTitle requires children", () => {
  // @ts-expect-error el título es la única fuente del nombre accesible
  const props: SheetTitleProps = {};

  expectTypeOf(props).toEqualTypeOf<SheetTitleProps>();
});

test("SheetContent sides are the four documented values", () => {
  expectTypeOf<SheetSide>().toEqualTypeOf<"top" | "right" | "bottom" | "left">();
  expectTypeOf<{ side: "left" }>().toMatchTypeOf<SheetContentProps>();
  expectTypeOf<{ side: "bottom"; showCloseButton: false }>().toMatchTypeOf<SheetContentProps>();

  // @ts-expect-error el lado no está en la escala
  const props: SheetContentProps = { side: "center" };

  expectTypeOf(props).toEqualTypeOf<SheetContentProps>();
});
