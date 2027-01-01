import { expectTypeOf, test } from "vitest";

import type { DrawerContentProps, DrawerTitleProps } from "./drawer";

test("DrawerTitle requires children", () => {
  // @ts-expect-error el título es la única fuente del nombre accesible
  const props: DrawerTitleProps = {};

  expectTypeOf(props).toEqualTypeOf<DrawerTitleProps>();
});

test("DrawerContent accepts snap points and the drag handle switch", () => {
  expectTypeOf<{ snapPoints: (string | number)[] }>().toMatchTypeOf<DrawerContentProps>();
  expectTypeOf<{
    activeSnapPoint: number;
    setActiveSnapPoint: (point: string | number | null) => void;
  }>().toMatchTypeOf<DrawerContentProps>();
  expectTypeOf<{ showHandle: false }>().toMatchTypeOf<DrawerContentProps>();

  // @ts-expect-error showHandle es booleano, no un texto
  const props: DrawerContentProps = { showHandle: "sí" };
  void props;
});
