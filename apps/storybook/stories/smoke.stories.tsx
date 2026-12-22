import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@vtm/ui";

/**
 * Smoke story audited by tests/playwright/a11y/lighthouse.spec.ts. Its id
 * (`smoke-button--labelled`) is hard-coded in that spec, and the button stays
 * icon-only on purpose: its accessible name is the aria-label, so removing the
 * label fails both the axe and the Lighthouse accessibility audits.
 */
const meta = {
  title: "Smoke/Button",
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Labelled: Story = {
  args: {
    "aria-label": "Join Valencia Toastmasters",
    children: <span aria-hidden="true">→</span>,
  },
};
