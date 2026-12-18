import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, http } from "msw";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { mswServer } from "./msw-server";

describe("test harness", () => {
  it("renders with Testing Library, jest-dom matchers and vitest-axe matchers", async () => {
    const { container } = render(<button type="button">Inscribirme</button>);

    expect(screen.getByRole("button", { name: "Inscribirme" })).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("handles a user interaction with user-event", async () => {
    const user = userEvent.setup();
    const { container } = render(<button type="button">Enviar</button>);

    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(container.querySelector("button")).toBeInTheDocument();
  });

  it("serves the base health handler through MSW", async () => {
    const response = await fetch("/api/health");

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("passes for fetch('/api/x') when a handler is registered", async () => {
    mswServer.use(http.get("/api/x", () => HttpResponse.json({ handled: true })));

    const response = await fetch("/api/x");

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ handled: true });
  });
});
