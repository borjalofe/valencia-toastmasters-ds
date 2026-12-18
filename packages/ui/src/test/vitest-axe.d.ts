import type { AxeMatchers } from "vitest-axe";

declare module "vitest" {
  interface Assertion<R extends void | Promise<void> = void, T = unknown> extends AxeMatchers {}
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}
