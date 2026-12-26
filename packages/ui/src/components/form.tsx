"use client";

import { Slot } from "@radix-ui/react-slot";
import { type ComponentProps, createContext, type ReactNode, useContext } from "react";
import {
  Controller,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
  FormProvider,
  get,
  type UseFormReturn,
  useFormContext,
} from "react-hook-form";
import { Field, FieldDescription, FieldError, FieldLabel, useFieldControl } from "./field";

/**
 * Form integration over react-hook-form and zod. `Form` wraps `FormProvider`
 * and renders a `<form>` with `noValidate`, so the browser's own validation
 * never competes with the message the schema produces. `FormField` wraps
 * `Controller` and publishes the field name through context; `FormItem`,
 * `FormLabel`, `FormControl`, `FormDescription` and `FormMessage` compose the
 * `Field` parts of M4-01, so the ids, the `aria-describedby` of the mounted
 * parts and the `aria-invalid` of the control keep coming from `Field`.
 *
 * Tokens: the error message paints `--destructive`, inherited from
 * `FieldError`; every other style comes from `Field`, `Label` and the control.
 */
type FormFieldContextValue = {
  name: string;
};

const FormFieldContext = createContext<FormFieldContextValue | null>(null);

function useFormField(): { name: string; error: unknown } {
  const fieldContext = useContext(FormFieldContext);
  if (!fieldContext) {
    throw new Error("Form parts must be rendered inside <FormField>.");
  }
  const { getFieldState, formState } = useFormContext();
  const fieldState = getFieldState(fieldContext.name as FieldPath<FieldValues>, formState);
  return { name: fieldContext.name, error: fieldState.error };
}

export type FormProps<TFieldValues extends FieldValues = FieldValues> = Omit<
  ComponentProps<"form">,
  "children"
> & {
  form: UseFormReturn<TFieldValues>;
  children?: ReactNode;
};

export function Form<TFieldValues extends FieldValues = FieldValues>({
  form,
  children,
  ...props
}: FormProps<TFieldValues>) {
  return (
    <FormProvider {...form}>
      <form data-slot="form" noValidate {...props}>
        {children}
      </form>
    </FormProvider>
  );
}

export function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(props: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
}

export function FormItem(props: ComponentProps<typeof Field>) {
  return <Field data-slot="form-item" {...props} />;
}

export function FormLabel(props: ComponentProps<typeof FieldLabel>) {
  return <FieldLabel data-slot="form-label" {...props} />;
}

export function FormControl(props: ComponentProps<typeof Slot>) {
  const control = useFieldControl();
  return <Slot data-slot="form-control" {...control} {...props} />;
}

export function FormDescription(props: ComponentProps<typeof FieldDescription>) {
  return <FieldDescription data-slot="form-description" {...props} />;
}

export function FormMessage({ className, children, ...props }: ComponentProps<typeof FieldError>) {
  const { error } = useFormField();
  const message = get(error as Record<string, unknown> | undefined, "message");
  const body = typeof message === "string" && message !== "" ? message : children;
  if (body === undefined || body === null || body === "") return null;
  return (
    <FieldError data-slot="form-message" className={className} {...props}>
      {body}
    </FieldError>
  );
}
