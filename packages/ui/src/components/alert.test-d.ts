import { expectTypeOf, test } from "vitest";

import { Alert, type AlertProps } from "./alert";

test("AlertProps accepts an icon only together with its iconLabel", () => {
  expectTypeOf<{ icon: string; iconLabel: string }>().toMatchTypeOf<AlertProps>();
  expectTypeOf<{ variant: "destructive" }>().toMatchTypeOf<AlertProps>();
});

test("Alert rejects an icon with no iconLabel", () => {
  // @ts-expect-error an icon needs an accessible label
  const props: AlertProps = { icon: "<svg />" };

  expectTypeOf(props).toEqualTypeOf<AlertProps>();
  expectTypeOf(Alert).toBeFunction();
});
