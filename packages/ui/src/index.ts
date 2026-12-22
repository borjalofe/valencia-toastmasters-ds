import { colors } from "@vtm/tokens";

export { Button, type ButtonProps, buttonVariants } from "./components/button";
export { Input, type InputProps } from "./components/input";

export function brandColor(): string {
  return colors.brand;
}
