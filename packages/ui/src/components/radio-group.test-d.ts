import { expectTypeOf, test } from "vitest";

import { RadioGroup, type RadioGroupProps } from "./radio-group";

test("RadioGroupProps accepts aria-label or aria-labelledby as its name", () => {
  expectTypeOf<{ "aria-label": string }>().toMatchTypeOf<RadioGroupProps>();
  expectTypeOf<{ "aria-labelledby": string }>().toMatchTypeOf<RadioGroupProps>();
});

test("RadioGroup rejects a group with no accessible name", () => {
  // @ts-expect-error the group needs aria-label or aria-labelledby
  const props: RadioGroupProps = { defaultValue: "llamada" };

  expectTypeOf(props).toEqualTypeOf<RadioGroupProps>();
  expectTypeOf(RadioGroup).toBeFunction();
});
