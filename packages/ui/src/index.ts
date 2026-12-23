import { colors } from "@vtm/tokens";

export { Button, type ButtonProps, buttonVariants } from "./components/button";
export { Input, type InputProps } from "./components/input";
export { Label, type LabelProps, labelVariants } from "./components/label";
export { Textarea, type TextareaProps } from "./components/textarea";

export function brandColor(): string {
  return colors.brand;
}
