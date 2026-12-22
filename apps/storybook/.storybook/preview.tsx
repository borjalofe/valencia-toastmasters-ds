import type { Decorator, Preview } from "@storybook/nextjs-vite";
import "@vtm/tokens/theme.css";
import "@vtm/tokens/tokens.css";

type ThemeChoice = "claro" | "oscuro";

const withTheme: Decorator = (Story, context) => {
  const choice = context.globals.theme as ThemeChoice | undefined;
  const dark = choice === "oscuro";
  return (
    <div
      data-theme={dark ? "dark" : "light"}
      className={dark ? "dark" : undefined}
      style={{ background: "var(--background)", color: "var(--foreground)" }}
    >
      <main>
        <Story />
      </main>
    </div>
  );
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Tema de los tokens de @vtm/tokens",
      toolbar: {
        title: "Tema",
        icon: "mirror",
        items: [
          { value: "claro", title: "Claro" },
          { value: "oscuro", title: "Oscuro" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "claro",
  },
  decorators: [withTheme],
  parameters: {
    a11y: {
      test: "error",
      options: {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      },
    },
  },
};

export default preview;
