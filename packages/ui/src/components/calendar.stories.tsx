import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import * as React from "react";
import type { DateRange, Matcher } from "react-day-picker";
import { Calendar } from "./calendar";

/** Authored once so the story does not rebuild the layout object on every render. */
const STORY_LAYOUT = { display: "grid", gap: "0.75rem", justifyItems: "start" };

/** Fixed month and day of today so the demo does not depend on the run date. */
const DEMO_MONTH = new Date(2026, 0, 1);
const DEMO_TODAY = new Date(2026, 0, 8);
const SINGLE_PRESET = new Date(2026, 0, 15);
const MULTIPLE_PRESET = [new Date(2026, 0, 5), new Date(2026, 0, 20)];
const RANGE_PRESET: DateRange = { from: new Date(2026, 0, 10), to: new Date(2026, 0, 14) };
const WEEKEND_DAYS = [0, 6] as const;

type DemoArgs = {
  mode: "single" | "multiple" | "range";
  captionLayout: "label" | "dropdown";
  showOutsideDays: boolean;
  disabled: boolean;
  numberOfMonths: number;
};

function CalendarDemo({
  mode,
  captionLayout,
  showOutsideDays,
  disabled,
  numberOfMonths,
}: DemoArgs) {
  const [single, setSingle] = React.useState<Date | undefined>(SINGLE_PRESET);
  const [multiple, setMultiple] = React.useState<Date[] | undefined>(MULTIPLE_PRESET);
  const [range, setRange] = React.useState<DateRange | undefined>(RANGE_PRESET);
  const disabledDays: Matcher | undefined = disabled ? { dayOfWeek: [...WEEKEND_DAYS] } : undefined;

  return (
    <div style={STORY_LAYOUT}>
      {mode === "range" ? (
        <Calendar
          mode="range"
          defaultMonth={DEMO_MONTH}
          today={DEMO_TODAY}
          captionLayout={captionLayout}
          showOutsideDays={showOutsideDays}
          disabled={disabledDays}
          numberOfMonths={numberOfMonths}
          selected={range}
          onSelect={setRange}
        />
      ) : null}
      {mode === "multiple" ? (
        <Calendar
          mode="multiple"
          defaultMonth={DEMO_MONTH}
          today={DEMO_TODAY}
          captionLayout={captionLayout}
          showOutsideDays={showOutsideDays}
          disabled={disabledDays}
          numberOfMonths={numberOfMonths}
          selected={multiple}
          onSelect={setMultiple}
        />
      ) : null}
      {mode === "single" ? (
        <Calendar
          mode="single"
          defaultMonth={DEMO_MONTH}
          today={DEMO_TODAY}
          captionLayout={captionLayout}
          showOutsideDays={showOutsideDays}
          disabled={disabledDays}
          numberOfMonths={numberOfMonths}
          selected={single}
          onSelect={setSingle}
        />
      ) : null}
      <button
        type="button"
        className="rounded-md border border-input bg-background px-3 py-1.5 text-sm"
      >
        Confirmar
      </button>
    </div>
  );
}

const meta = {
  title: "Forms/Calendar",
  component: CalendarDemo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Calendario de fechas sobre `react-day-picker` con el locale `es` y la semana empezando en lunes (`weekStartsOn={1}`). Acepta `mode` `single`, `multiple` y `range`, y la cabecera `label` o `dropdown`. Los estados usan los tokens del tema: seleccionado con `--primary` y `--primary-foreground`, hoy con `--accent` y `--accent-foreground`, fuera de mes con `--muted-foreground`, deshabilitado con `--muted` y `--muted-foreground`, y el foco con `--ring`. La fecha es la local del navegador: el componente no maneja zonas horarias. La story fija `today` para que el estado de hoy no dependa del día de la corrida.",
      },
    },
  },
  argTypes: {
    mode: {
      control: "select",
      options: ["single", "multiple", "range"],
      description: "Modo de selección: un día, varios días o un rango.",
      table: { defaultValue: { summary: "single" } },
    },
    captionLayout: {
      control: "select",
      options: ["label", "dropdown"],
      description: "Cabecera con la etiqueta del mes o con los selects de mes y año.",
      table: { defaultValue: { summary: "label" } },
    },
    showOutsideDays: {
      control: "boolean",
      description: "Muestra los días de los meses vecinos en las celdas vacías.",
      table: { defaultValue: { summary: "true" } },
    },
    disabled: {
      control: "boolean",
      description: "Deshabilita sábados y domingos para ver el estado deshabilitado.",
      table: { defaultValue: { summary: "false" } },
    },
    numberOfMonths: {
      control: "number",
      description: "Cantidad de meses visibles a la vez.",
      table: { defaultValue: { summary: "1" } },
    },
  },
  args: {
    mode: "single",
    captionLayout: "label",
    showOutsideDays: true,
    disabled: false,
    numberOfMonths: 1,
  },
  render: (args) => <CalendarDemo key={JSON.stringify(args)} {...args} />,
} satisfies Meta<DemoArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {};

export const Rango: Story = {
  args: { mode: "range" },
};

export const Multiple: Story = {
  args: { mode: "multiple" },
};

export const DosMeses: Story = {
  args: { numberOfMonths: 2 },
};
