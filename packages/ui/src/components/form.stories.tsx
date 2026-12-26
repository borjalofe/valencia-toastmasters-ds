import { zodResolver } from "@hookform/resolvers/zod";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "./button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./form";
import { Input } from "./input";

const contactSchema = z.object({
  email: z.email("El correo no tiene un formato válido."),
});

type ContactValues = z.infer<typeof contactSchema>;

type DemoArgs = {
  mode: "onSubmit" | "onTouched" | "onChange";
  disabled: boolean;
  email: string;
  errorOnMount: boolean;
  submitOnMount: boolean;
};

function FormDemo({ mode, disabled, email, errorOnMount, submitOnMount }: DemoArgs) {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode,
    defaultValues: { email },
  });
  const [sent, setSent] = useState<string | null>(null);
  const { trigger, handleSubmit } = form;

  useEffect(() => {
    if (errorOnMount) void trigger("email");
  }, [errorOnMount, trigger]);

  useEffect(() => {
    if (submitOnMount) {
      void handleSubmit((values) => setSent(values.email))();
    }
  }, [submitOnMount, handleSubmit]);

  return (
    <Form
      form={form}
      className="flex w-full max-w-md flex-col gap-4"
      onSubmit={handleSubmit((values) => setSent(values.email))}
    >
      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Correo electrónico</FormLabel>
            <FormControl>
              <Input {...field} disabled={disabled} placeholder="nombre@ejemplo.com" />
            </FormControl>
            <FormDescription>Lo usamos solo para avisarte cuando cambia la sala.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={disabled}>
          Enviar
        </Button>
        {sent ? <p className="text-sm text-muted-foreground">Enviado: {sent}</p> : null}
      </div>
    </Form>
  );
}

const meta = {
  title: "Forms/Form",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          'Formulario integrado con react-hook-form y zod. El esquema de ejemplo valida `email` con `z.email()` y el resolver traduce el error al mensaje del `FormMessage`, que se anuncia por `role="alert"` y pinta `--destructive`. `Form` envuelve a `FormProvider` y renderiza el `<form>` con `noValidate`, para que la validación nativa del navegador no compita con la del esquema: el mensaje que se lee es siempre el de zod. `FormItem`, `FormLabel`, `FormControl`, `FormDescription` y `FormMessage` componen las partes de `Field` (M4-01), así que el `id` del control, el `aria-describedby` de las partes montadas y el `aria-invalid` siguen viniendo de `Field`; `FormControl` los inyecta sobre el control con `Slot`.',
      },
    },
  },
  argTypes: {
    mode: {
      control: "select",
      options: ["onSubmit", "onTouched", "onChange"],
      description:
        "Modo de validación de `useForm`: `onSubmit` valida al enviar, `onTouched` al salir del campo y `onChange` en cada cambio.",
    },
    disabled: {
      control: "boolean",
      description: "Deshabilita el control y el botón de envío del ejemplo.",
    },
    email: {
      control: "text",
      description: "Valor inicial del campo `email` del ejemplo; cambiarlo remonta el formulario.",
    },
    errorOnMount: {
      control: "boolean",
      description:
        "Dispara la validación al montar para documentar el estado con error sin interacción.",
    },
    submitOnMount: {
      control: "boolean",
      description: "Envía el formulario al montar para documentar el estado enviado.",
    },
  },
  args: {
    mode: "onSubmit",
    disabled: false,
    email: "",
    errorOnMount: false,
    submitOnMount: false,
  },
  render: (args) => <FormDemo key={`${args.email}-${args.mode}-${args.disabled}`} {...args} />,
} satisfies Meta<DemoArgs>;

export default meta;

type Story = StoryObj<DemoArgs>;

export const Default: Story = {};

export const ConError: Story = {
  args: { email: "socia@", errorOnMount: true },
};

export const Enviado: Story = {
  args: { email: "socia@ejemplo.com", submitOnMount: true },
};
