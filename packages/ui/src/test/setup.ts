import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, beforeEach, expect, vi } from "vitest";
import * as axeMatchers from "vitest-axe/matchers";

import { mswServer } from "./msw-server";

expect.extend(axeMatchers);

const originalConsoleError = console.error.bind(console);
const originalConsoleWarn = console.warn.bind(console);
const consoleErrors: string[] = [];
const consoleWarnings: string[] = [];

function formatConsoleArgs(args: unknown[]): string {
  return args
    .map((arg) => {
      if (typeof arg === "string") {
        return arg;
      }
      if (arg instanceof Error) {
        return arg.message;
      }
      try {
        return JSON.stringify(arg);
      } catch {
        return String(arg);
      }
    })
    .join(" ");
}

beforeAll(() => {
  mswServer.listen({ onUnhandledRequest: "error" });
});

beforeEach(() => {
  consoleErrors.length = 0;
  consoleWarnings.length = 0;
  vi.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
    const message = formatConsoleArgs(args);
    consoleErrors.push(message);
    originalConsoleError(...args);
    throw new Error(`console.error is not allowed in tests: ${message}`);
  });
  vi.spyOn(console, "warn").mockImplementation((...args: unknown[]) => {
    const message = formatConsoleArgs(args);
    consoleWarnings.push(message);
    originalConsoleWarn(...args);
    throw new Error(`console.warn is not allowed in tests: ${message}`);
  });
});

afterEach(() => {
  cleanup();
  mswServer.resetHandlers();
  const messages: string[] = [];
  if (consoleErrors.length > 0) {
    messages.push(`console.error calls:\n${consoleErrors.join("\n")}`);
  }
  if (consoleWarnings.length > 0) {
    messages.push(`console.warn calls:\n${consoleWarnings.join("\n")}`);
  }
  consoleErrors.length = 0;
  consoleWarnings.length = 0;
  vi.restoreAllMocks();
  if (messages.length > 0) {
    throw new Error(`Console output is not allowed in tests:\n${messages.join("\n\n")}`);
  }
});

afterAll(() => {
  mswServer.close();
});
