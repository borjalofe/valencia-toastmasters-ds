import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "./input-otp";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.375rem", width: "20rem" };

const HELP_ID = "input-otp-ayuda";

type PatternName = "digits" | "alphanumeric";

type DemoArgs = {
  maxLength: number;
  pattern: PatternName;
  value: string;
  separator: boolean;
  disabled: boolean;
  invalid: boolean;
};

function InputOTPDemo({ maxLength, pattern, value, separator, disabled, invalid }: DemoArgs) {
  const [code, setCode] = useState(value);
  const regex = pattern === "digits" ? REGEXP_ONLY_DIGITS : REGEXP_ONLY_DIGITS_AND_CHARS;
  const half = Math.ceil(maxLength / 2);
  const indexes = Array.from({ length: maxLength }, (_, index) => index);

  return (
    <div style={STORY_LAYOUT}>
      <InputOTP
        aria-label="Código de verificación"
        aria-describedby={HELP_ID}
        maxLength={maxLength}
        pattern={regex}
        value={code}
        onChange={setCode}
        disabled={disabled}
        invalid={invalid}
      >
        <InputOTPGroup>
          {indexes.slice(0, half).map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
        {separator ? <InputOTPSeparator /> : null}
        <InputOTPGroup>
          {indexes.slice(half).map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <p id={HELP_ID} className="text-muted-foreground text-sm">
        {invalid ? "El código tiene seis dígitos." : `Código de ${maxLength} dígitos.`}
      </p>
      <button
        type="button"
        className="justify-self-start rounded-md border border-input bg-background px-3 py-1.5 text-sm"
      >
        Verificar
      </button>
    </div>
  );
}

const meta = {
  title: "Forms/InputOTP",
  component: InputOTPDemo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'Campo de código de un solo uso sobre el paquete `input-otp`. Hay un único `<input>` real con `inputmode="numeric"`, `autocomplete="one-time-code"`, `pattern` y `maxLength`: el atributo `autocomplete="one-time-code"` es el que pide al sistema operativo el código que llegó por SMS y el que permite pegarlo completo en iOS, y el `pattern` descarta lo que no encaja antes de que el valor cambie. Los slots son presentación de los caracteres y quedan fuera del árbol accesible, así el valor se lee una sola vez. El nombre accesible es obligatorio en el tipo: `aria-label` o `aria-labelledby`. El código incompleto se anuncia por `aria-describedby`, que apunta al texto de ayuda, y con `invalid` la raíz gana `data-invalid` mientras el input lleva `aria-invalid`. Tokens: borde del slot `--input`, slot activo `--ring`, inválido `--destructive`, superficie `--background`, deshabilitado `--muted` con `--muted-foreground`; el parpadeo del cursor se cancela con `prefers-reduced-motion`.',
      },
    },
  },
  argTypes: {
    maxLength: {
      control: { type: "number" },
      description:
        "Cantidad de slots y de caracteres del código. Es el `maxLength` del input real.",
      table: { defaultValue: { summary: "6" } },
    },
    pattern: {
      control: { type: "select" },
      options: ["digits", "alphanumeric"],
      labels: { digits: "Solo dígitos", alphanumeric: "Dígitos y letras" },
      description:
        "Patrón que debe cumplir el valor. `digits` usa `REGEXP_ONLY_DIGITS` y descarta letras; `alphanumeric` usa `REGEXP_ONLY_DIGITS_AND_CHARS`.",
      table: { defaultValue: { summary: "digits" } },
    },
    value: {
      control: { type: "text" },
      description:
        "Valor que se ve al abrir la story. El campo es controlado: el estado vive en la story y el componente solo informa cada cambio.",
    },
    separator: {
      control: { type: "boolean" },
      description:
        "Dibuja `InputOTPSeparator` entre dos grupos de slots. El separador es visual y no recibe foco.",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: { type: "boolean" },
      description:
        "Bloquea el input real, publica `data-disabled` en la raíz y llena los slots con `--muted` y `--muted-foreground`.",
      table: { defaultValue: { summary: "false" } },
    },
    invalid: {
      control: { type: "boolean" },
      description:
        "Pone `aria-invalid` en el input real y `data-invalid` en la raíz, que cambia el borde de los slots a `--destructive` sin quitar el anillo del slot activo.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  render: (args) => <InputOTPDemo key={JSON.stringify(args)} {...args} />,
} satisfies Meta<typeof InputOTPDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    maxLength: 6,
    pattern: "digits",
    value: "",
    separator: false,
    disabled: false,
    invalid: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Campo vacío con seis slots y el texto de ayuda enlazado por `aria-describedby`. El primer `Tab` enfoca el input real, que es invisible: el anillo `--ring` y el cursor aparecen en el slot activo.",
      },
    },
  },
};

export const SeisDigitos: Story = {
  args: {
    maxLength: 6,
    pattern: "digits",
    value: "123456",
    separator: true,
    disabled: false,
    invalid: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Código completo repartido en dos grupos de tres con `InputOTPSeparator` en medio. Los seis slots muestran los dígitos y el valor se lee una sola vez desde el input real.",
      },
    },
  },
};

export const Invalido: Story = {
  args: {
    maxLength: 6,
    pattern: "digits",
    value: "12",
    separator: true,
    disabled: false,
    invalid: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Código incompleto: la raíz lleva `data-invalid="true"`, el input `aria-invalid="true"` y el borde de los slots pasa a `--destructive`; el texto de ayuda explica qué falta y se anuncia por `aria-describedby`.',
      },
    },
  },
};

export const Deshabilitado: Story = {
  args: {
    maxLength: 6,
    pattern: "digits",
    value: "123456",
    separator: false,
    disabled: true,
    invalid: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Campo bloqueado: el input real queda `disabled`, la raíz publica `data-disabled="true"` y los slots se rellenan con `--muted` y leen `--muted-foreground`.',
      },
    },
  },
};
