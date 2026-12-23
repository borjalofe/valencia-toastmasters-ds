import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";

function ReunionCard({ variant }: { variant?: "default" | "navy" }) {
  return (
    <Card variant={variant}>
      <CardHeader>
        <CardTitle>Reunión de marzo</CardTitle>
        <CardDescription>Jueves 19:00, aula 3.</CardDescription>
      </CardHeader>
      <CardContent>Traé tu guion impreso.</CardContent>
      <CardFooter>Confirmá antes del martes.</CardFooter>
    </Card>
  );
}

describe("Card", () => {
  it("renders every part with its data-slot", () => {
    render(<ReunionCard />);

    const card = screen.getByText("Reunión de marzo").closest("[data-slot='card']");
    expect(card).toHaveAttribute("data-slot", "card");
    for (const slot of [
      "card-header",
      "card-title",
      "card-description",
      "card-content",
      "card-footer",
    ]) {
      expect(card?.querySelector(`[data-slot='${slot}']`), slot).not.toBeNull();
    }
  });

  it("keeps the shadow only inside hover and pairs it with the 2 px lift", () => {
    render(<ReunionCard />);

    const card = screen.getByText("Reunión de marzo").closest("[data-slot='card']");
    const classes = (card?.getAttribute("class") ?? "").split(/\s+/).filter(Boolean);

    const shadows = classes.filter((name) => /(^|:)shadow-/.test(name));
    expect(shadows).toEqual(["hover:shadow-card"]);
    expect(classes).toContain("hover:-translate-y-0.5");
    expect(classes.filter((name) => name.includes("scale"))).toEqual([]);
  });

  it("applies the default token pair and muted description", () => {
    render(<ReunionCard />);

    const card = screen.getByText("Reunión de marzo").closest("[data-slot='card']");
    expect(card).toHaveAttribute("data-variant", "default");
    expect(card?.className).toContain("border-border");
    expect(card?.className).toContain("text-foreground");
    expect(screen.getByText("Jueves 19:00, aula 3.").className).toContain("text-muted-foreground");
    expect(screen.getByText("Reunión de marzo").className).toContain("text-inherit");
  });

  it("applies the navy pair to the card and to its description", () => {
    render(<ReunionCard variant="navy" />);

    const card = screen.getByText("Reunión de marzo").closest("[data-slot='card']");
    expect(card).toHaveAttribute("data-variant", "navy");
    expect(card?.className).toContain("bg-info");
    expect(card?.className).toContain("text-info-foreground");
    expect(card?.className).toContain("[&_[data-slot=card-description]]:text-info-foreground");
  });

  it("stays axe clean in both variants", async () => {
    const { container } = render(
      <>
        <ReunionCard />
        <ReunionCard variant="navy" />
      </>,
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
