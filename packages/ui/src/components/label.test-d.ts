import { expectTypeOf, test } from "vitest";

import { Label, type LabelProps } from "./label";

test("LabelProps requires htmlFor and accepts both variants", () => {
  expectTypeOf<LabelProps>().toMatchTypeOf<{
    htmlFor: string;
    required?: boolean;
    variant?: "default" | "row" | null;
  }>();
});

test("Label rejects a variant outside the list", () => {
  // @ts-expect-error the variant is not part of the design system
  const props: LabelProps = { htmlFor: "email", variant: "floating" };

  expectTypeOf(props).toEqualTypeOf<LabelProps>();
  expectTypeOf(Label).toBeFunction();
});
