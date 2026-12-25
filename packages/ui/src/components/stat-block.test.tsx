import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { StatBlock } from "./stat-block";

const STATS = [
  { value: "+12.000", label: "Discursos evaluados con feedback individual" },
  { value: "120", label: "Socios y socias activos en Valencia" },
  { value: "8", label: "Concursos anuales de oratoria y evaluación" },
];

function root(container: HTMLElement): HTMLElement {
  const element = container.querySelector<HTMLElement>("[data-slot='stat-block']");
  if (!element) throw new Error("stat-block root not rendered");
  return element;
}

describe("StatBlock", () => {
  it("renders one cell per stat as literal text on the left alignment", () => {
    const { container } = render(<StatBlock stats={STATS} />);

    const cells = screen.getAllByRole("listitem");
    expect(cells).toHaveLength(3);

    const first = cells[0] as HTMLElement;
    expect(first).toHaveClass("min-w-0");
    expect(within(first).getByText("+12.000")).toHaveClass("font-display", "text-7xl");
    expect(within(first).getByText("Discursos evaluados con feedback individual")).toHaveClass(
      "text-sm",
      "tracking-wide",
      "break-words",
    );

    const list = root(container).querySelector<HTMLElement>("[data-slot='stat-block-list']");
    expect(list).toHaveClass(
      "grid",
      "grid-cols-1",
      "md:grid-cols-2",
      "lg:grid-cols-3",
      "text-left",
    );
    expect(list).not.toHaveClass("text-right");
  });

  it("aligns right when asked and keeps every cell on the grid", () => {
    const { container } = render(<StatBlock stats={STATS} align="right" />);

    const list = root(container).querySelector<HTMLElement>("[data-slot='stat-block-list']");
    expect(list).toHaveClass("text-right");
    expect(list).not.toHaveClass("text-left");
    expect(root(container)).toHaveAttribute("data-align", "right");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("takes the navy surface from Card instead of declaring colours", () => {
    const { container } = render(<StatBlock stats={STATS} variant="navy" />);

    expect(root(container)).toHaveAttribute("data-variant", "navy");
    expect(root(container)).toHaveClass("bg-info", "text-info-foreground");
  });

  it("has no axe violations", async () => {
    const { container } = render(<StatBlock stats={STATS} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
