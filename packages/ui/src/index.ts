export {
  Alert,
  AlertDescription,
  type AlertDescriptionProps,
  type AlertProps,
  AlertTitle,
  type AlertTitleProps,
  alertVariants,
} from "./components/alert";
export {
  Badge,
  type BadgeProps,
  badgeVariants,
} from "./components/badge";
export {
  Breadcrumb,
  BreadcrumbItem,
  type BreadcrumbItemProps,
  BreadcrumbLink,
  type BreadcrumbLinkProps,
  BreadcrumbList,
  type BreadcrumbListProps,
  BreadcrumbPage,
  type BreadcrumbPageProps,
  type BreadcrumbProps,
  BreadcrumbSeparator,
  type BreadcrumbSeparatorProps,
} from "./components/breadcrumb";
export {
  Calendar,
  CalendarDayButton,
  type CalendarDayButtonProps,
  type CalendarProps,
} from "./components/calendar";
export {
  Card,
  CardContent,
  type CardContentProps,
  CardDescription,
  type CardDescriptionProps,
  CardFooter,
  type CardFooterProps,
  CardHeader,
  type CardHeaderProps,
  type CardProps,
  CardTitle,
  type CardTitleProps,
  cardVariants,
} from "./components/card";
export {
  SectionMenu,
  type SectionMenuItem,
  type SectionMenuProps,
} from "./components/section-menu";
export { Separator, type SeparatorProps } from "./components/separator";
export {
  SiteHeader,
  type SiteHeaderLink,
  type SiteHeaderNavItem,
  type SiteHeaderProps,
} from "./components/site-header";
export {
  Slider,
  type SliderProps,
  SliderRange,
  SliderThumb,
  type SliderThumbProps,
  SliderTrack,
} from "./components/slider";

import { colors } from "@vtm/tokens";

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPortal,
  type AlertDialogProps,
  AlertDialogTitle,
  type AlertDialogTitleProps,
  AlertDialogTrigger,
} from "./components/alert-dialog";
export { Button, type ButtonProps, buttonVariants } from "./components/button";
export {
  ButtonGroup,
  type ButtonGroupProps,
  ButtonGroupSeparator,
  type ButtonGroupSeparatorProps,
  ButtonGroupText,
  type ButtonGroupTextProps,
} from "./components/button-group";
export { Callout, type CalloutProps, calloutVariants } from "./components/callout";
export { Checkbox, type CheckboxProps } from "./components/checkbox";
export {
  Dialog,
  DialogClose,
  DialogContent,
  type DialogContentProps,
  type DialogContentSize,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  type DialogProps,
  DialogTitle,
  type DialogTitleProps,
  DialogTrigger,
  dialogContentVariants,
} from "./components/dialog";
export {
  Drawer,
  DrawerClose,
  DrawerContent,
  type DrawerContentProps,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerOverlay,
  DrawerPortal,
  type DrawerProps,
  DrawerTitle,
  type DrawerTitleProps,
  DrawerTrigger,
} from "./components/drawer";
export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./components/dropdown-menu";
export {
  ExpanderList,
  type ExpanderListItem,
  type ExpanderListProps,
} from "./components/expander-list";
export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  type FieldErrorEntry,
  type FieldErrorProps,
  FieldGroup,
  FieldLabel,
  type FieldLabelProps,
  FieldLegend,
  type FieldOrientation,
  type FieldProps,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  fieldVariants,
  useFieldControl,
} from "./components/field";
export {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  type FormProps,
} from "./components/form";
export { HeroBanner, type HeroBannerProps } from "./components/hero-banner";
export {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "./components/hover-card";
export { Input, type InputProps } from "./components/input";
export {
  InputGroup,
  InputGroupAddon,
  type InputGroupAddonProps,
  InputGroupButton,
  type InputGroupButtonProps,
  InputGroupInput,
  type InputGroupInputProps,
  type InputGroupProps,
  InputGroupText,
  InputGroupTextarea,
  type InputGroupTextareaProps,
  type InputGroupTextProps,
  inputGroupAddonVariants,
  inputGroupButtonVariants,
} from "./components/input-group";
export {
  InputOTP,
  InputOTPGroup,
  type InputOTPGroupProps,
  type InputOTPProps,
  InputOTPSeparator,
  type InputOTPSeparatorProps,
  InputOTPSlot,
  type InputOTPSlotProps,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "./components/input-otp";
export { Label, type LabelProps, labelVariants } from "./components/label";
export {
  NativeSelect,
  NativeSelectOptGroup,
  type NativeSelectOptGroupProps,
  NativeSelectOption,
  type NativeSelectOptionProps,
  type NativeSelectProps,
} from "./components/native-select";
export {
  RadioGroup,
  RadioGroupItem,
  type RadioGroupItemProps,
  type RadioGroupProps,
} from "./components/radio-group";
export {
  Select,
  SelectContent,
  SelectItem,
  type SelectProps,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./components/select";
export {
  Sheet,
  SheetClose,
  SheetContent,
  type SheetContentProps,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  type SheetProps,
  type SheetSide,
  SheetTitle,
  type SheetTitleProps,
  SheetTrigger,
  sheetContentVariants,
} from "./components/sheet";
export { StatBlock, type StatBlockProps, type StatBlockStat } from "./components/stat-block";
export { Textarea, type TextareaProps } from "./components/textarea";
export { Toggle, type ToggleProps, toggleVariants } from "./components/toggle";
export {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupItemProps,
  type ToggleGroupProps,
} from "./components/toggle-group";

export function brandColor(): string {
  return colors.brand;
}
export {
  Popover,
  PopoverAnchor,
  PopoverClose,
  PopoverContent,
  type PopoverContentProps,
  type PopoverProps,
  PopoverTrigger,
} from "./components/popover";
export { Switch, type SwitchProps } from "./components/switch";
