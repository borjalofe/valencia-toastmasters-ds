"use client";

import { cva, type VariantProps } from "class-variance-authority";
import {
  type ComponentProps,
  createContext,
  type FieldsetHTMLAttributes,
  type HTMLAttributes,
  type LabelHTMLAttributes,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import { Label } from "./label";
import { Separator } from "./separator";

/**
 * Field composition over plain HTML, no Radix primitive and no form library.
 * `Field` mints one base id and hands out three derived ids through a React
 * context: the control id that `FieldLabel` uses as `htmlFor`, the description
 * id and the error id. `FieldDescription` and `FieldError` register themselves
 * while mounted, so the context builds `aria-describedby` out of the parts that
 * really exist: description only, error only, both, or nothing at all. A mounted
 * `FieldError` also flips the root to `data-invalid` and the control to
 * `aria-invalid="true"` through `useFieldControl()`.
 *
 * Tokens: `--foreground` on the label and the title, `--muted-foreground` on
 * the description, `--destructive` on the error and the required marker,
 * `--border` on `FieldSeparator` and `--ring` on the focus ring, which the
 * control already paints through its own `focus-visible` classes.
 */
export const fieldVariants = cva("flex w-full min-w-0", {
  variants: {
    orientation: {
      vertical: "flex-col gap-2",
      horizontal: "flex-row items-start gap-3",
      responsive: "flex-col gap-2 md:flex-row md:items-start",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

export type FieldOrientation = "vertical" | "horizontal" | "responsive";

type FieldContextValue = {
  controlId: string;
  descriptionId: string;
  errorId: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  setDescription: (mounted: boolean) => void;
  setError: (mounted: boolean) => void;
};

const FieldContext = createContext<FieldContextValue | null>(null);

function useFieldContext(): FieldContextValue {
  const context = useContext(FieldContext);
  if (!context) {
    throw new Error("Field parts must be rendered inside <Field>.");
  }
  return context;
}

/**
 * Props for the consumer's control: the id minted by `Field`, the
 * `aria-describedby` of the parts that are mounted and `aria-invalid` while an
 * error is shown. Spread it on `Input`, `Textarea`, `Select` or any other
 * control; the field never rewrites those components.
 */
export function useFieldControl(): {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": boolean | undefined;
} {
  const { controlId, describedBy, invalid } = useFieldContext();
  return {
    id: controlId,
    "aria-describedby": describedBy,
    "aria-invalid": invalid ? true : undefined,
  };
}

export type FieldProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof fieldVariants> & {
    required?: boolean;
  };

export function Field({
  orientation,
  required = false,
  className,
  children,
  ...props
}: FieldProps) {
  const baseId = useId();
  const [mounted, setMounted] = useState({ description: false, error: false });

  const controlId = `${baseId}-control`;
  const descriptionId = `${baseId}-description`;
  const errorId = `${baseId}-error`;
  const invalid = mounted.error;

  const setDescription = useCallback((value: boolean) => {
    setMounted((current) =>
      current.description === value ? current : { ...current, description: value },
    );
  }, []);
  const setError = useCallback((value: boolean) => {
    setMounted((current) => (current.error === value ? current : { ...current, error: value }));
  }, []);

  const describedBy =
    [mounted.description ? descriptionId : null, mounted.error ? errorId : null]
      .filter((id): id is string => id !== null)
      .join(" ") || undefined;

  const value = useMemo<FieldContextValue>(
    () => ({
      controlId,
      descriptionId,
      errorId,
      describedBy,
      invalid,
      required,
      setDescription,
      setError,
    }),
    [controlId, descriptionId, errorId, describedBy, invalid, required, setDescription, setError],
  );

  return (
    <FieldContext.Provider value={value}>
      <div
        data-slot="field"
        data-orientation={orientation ?? "vertical"}
        data-invalid={invalid ? "true" : undefined}
        className={fieldVariants({ orientation, className })}
        {...props}
      >
        {children}
      </div>
    </FieldContext.Provider>
  );
}

export type FieldLabelProps = Omit<LabelHTMLAttributes<HTMLLabelElement>, "htmlFor"> & {
  htmlFor?: string;
  required?: boolean;
};

export function FieldLabel({ htmlFor, required, ...props }: FieldLabelProps) {
  const context = useFieldContext();
  return (
    <Label
      data-slot="field-label"
      htmlFor={htmlFor ?? context.controlId}
      required={required ?? context.required}
      {...props}
    />
  );
}

export function FieldDescription({
  id,
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  const context = useFieldContext();
  const { setDescription } = context;

  useEffect(() => {
    setDescription(true);
    return () => setDescription(false);
  }, [setDescription]);

  return (
    <p
      data-slot="field-description"
      id={id ?? context.descriptionId}
      className={
        className
          ? `text-caption text-muted-foreground ${className}`
          : "text-caption text-muted-foreground"
      }
      {...props}
    />
  );
}

export type FieldErrorEntry = { message?: string };

export type FieldErrorProps = Omit<HTMLAttributes<HTMLParagraphElement>, "children"> & {
  children?: ReactNode;
  errors?: readonly FieldErrorEntry[];
  message?: (errors: readonly FieldErrorEntry[]) => ReactNode;
};

export function FieldError({
  children,
  errors,
  message,
  id,
  className,
  ...props
}: FieldErrorProps) {
  const context = useFieldContext();
  const { setError } = context;

  const resolved =
    children ?? (message && errors ? message(errors) : undefined) ?? errors?.[0]?.message;
  const hasText = resolved !== undefined && resolved !== null && resolved !== "";

  useEffect(() => {
    if (!hasText) return;
    setError(true);
    return () => setError(false);
  }, [hasText, setError]);

  if (!hasText) return null;

  return (
    <p
      data-slot="field-error"
      role="alert"
      id={id ?? context.errorId}
      className={
        className ? `text-caption text-destructive ${className}` : "text-caption text-destructive"
      }
      {...props}
    >
      {resolved}
    </p>
  );
}

export function FieldGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="field-group"
      className={className ? `flex flex-col gap-4 ${className}` : "flex flex-col gap-4"}
      {...props}
    />
  );
}

export function FieldSet({ className, ...props }: FieldsetHTMLAttributes<HTMLFieldSetElement>) {
  return (
    <fieldset
      data-slot="field-set"
      className={
        className ? `flex min-w-0 flex-col gap-4 ${className}` : "flex min-w-0 flex-col gap-4"
      }
      {...props}
    />
  );
}

export function FieldLegend({ className, ...props }: HTMLAttributes<HTMLLegendElement>) {
  return (
    <legend
      data-slot="field-legend"
      className={
        className
          ? `text-sm font-semibold text-foreground ${className}`
          : "text-sm font-semibold text-foreground"
      }
      {...props}
    />
  );
}

export function FieldContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="field-content"
      className={
        className ? `flex min-w-0 flex-col gap-1 ${className}` : "flex min-w-0 flex-col gap-1"
      }
      {...props}
    />
  );
}

export function FieldTitle({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-title"
      className={
        className
          ? `text-sm font-medium text-foreground ${className}`
          : "text-sm font-medium text-foreground"
      }
      {...props}
    />
  );
}

export function FieldSeparator(props: ComponentProps<typeof Separator>) {
  return <Separator data-slot="field-separator" {...props} />;
}
