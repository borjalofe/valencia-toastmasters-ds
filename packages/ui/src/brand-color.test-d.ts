import { expectTypeOf, test } from "vitest";

import { brandColor } from "./index";

test("brandColor returns the brand color token as a string", () => {
  const color = brandColor();
  expectTypeOf(color).toEqualTypeOf<string>();
});

test("brandColor takes no arguments", () => {
  // @ts-expect-error brandColor takes no arguments
  brandColor("#ffffff");
});
