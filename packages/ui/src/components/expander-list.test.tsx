import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { ExpanderList, type ExpanderListItem } from "./expander-list";

const ITEMS: readonly ExpanderListItem[] = [
  {
    title: "¿Cómo me hago socio?",
    content: <p>Dos reuniones de invitado y alta en secretaría.</p>,
  },
  { title: "¿Cuánto cuesta la cuota?", content: <p>La cuota trimestral cubre sala y material.</p> },
];

function trigger(name: string): HTMLElement {
  return screen.getByRole("button", { name });
}

function panelOf(button: HTMLElement): HTMLElement {
  const id = button.getAttribute("aria-controls");
  const panel = id ? document.getElementById(id) : null;
  if (!panel) throw new Error("panel not found for trigger");
  return panel;
}

describe("ExpanderList", () => {
  it("gives every row a button with aria-expanded and aria-controls to its panel", () => {
    render(<ExpanderList items={ITEMS} />);

    for (const item of ITEMS) {
      const button = trigger(item.title);
      expect(button).toHaveAttribute("type", "button");
      expect(button).toHaveAttribute("aria-expanded", "false");
      const panel = panelOf(button);
      expect(panel).toHaveAttribute("hidden");
      expect(panel).toHaveTextContent(
        item.title === ITEMS[0].title
          ? "Dos reuniones de invitado"
          : "La cuota trimestral cubre sala",
      );
    }
  });

  it("toggles aria-expanded and the hidden panel with click", async () => {
    const user = userEvent.setup();
    render(<ExpanderList items={ITEMS} />);

    const button = trigger(ITEMS[0].title);
    const panel = panelOf(button);

    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveAttribute("hidden");

    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("hidden");
  });

  it("toggles aria-expanded with Enter and Space", async () => {
    const user = userEvent.setup();
    render(<ExpanderList items={ITEMS} />);

    const button = trigger(ITEMS[1].title);
    const panel = panelOf(button);

    await user.tab();
    await user.tab();
    expect(button).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveAttribute("hidden");

    await user.keyboard(" ");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveAttribute("hidden");
  });

  it("opens only the rows named by defaultOpen", () => {
    render(<ExpanderList items={ITEMS} defaultOpen={[1]} />);

    const first = trigger(ITEMS[0].title);
    const second = trigger(ITEMS[1].title);

    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(panelOf(first)).toHaveAttribute("hidden");
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(panelOf(second)).not.toHaveAttribute("hidden");
  });

  it("has no axe violations", async () => {
    const { container } = render(<ExpanderList items={ITEMS} defaultOpen={[0]} />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
