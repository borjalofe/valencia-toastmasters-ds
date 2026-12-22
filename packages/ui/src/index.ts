import { colors } from "@vtm/tokens";

export { Button, type ButtonProps, buttonVariants } from "./components/button";
export { Label, type LabelProps, labelVariants } from "./components/label";

export function brandColor(): string {
  return colors.brand;
}
