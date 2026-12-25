import { expectTypeOf, test } from "vitest";

import { Button, type ButtonProps } from "./button";

test("ButtonProps accepts the seven variants and four sizes", () => {
  expectTypeOf<ButtonProps>().toMatchTypeOf<{
    variant?:
      | "default"
      | "destructive"
      | "outline"
      | "secondary"
      | "tertiary"
      | "ghost"
      | "link"
      | null;
    size?: "default" | "sm" | "lg" | "icon" | null;
    asChild?: boolean;
    disabled?: boolean;
  }>();
});

test("Button rejects a variant outside the list", () => {
  // @ts-expect-error the variant is not part of the design system
  const props: ButtonProps = { variant: "unknown" };

  expectTypeOf(props).toEqualTypeOf<ButtonProps>();
  expectTypeOf(Button).toBeFunction();
});
