import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";

const STORY = `${STORYBOOK_URL}/iframe.html?id=blocks-site-header--default&viewMode=story`;

test("the submenu opens with click, Enter, Space and ArrowDown and closes with Escape", async ({
  page,
}) => {
  await page.goto(STORY);

  const disclosure = page.locator("#storybook-root [data-slot='site-header-disclosure']");
  await expect(disclosure).toHaveAttribute("aria-expanded", "false");

  await disclosure.hover();
  await expect(disclosure).toHaveAttribute("aria-expanded", "false");

  await disclosure.click();
  await expect(disclosure).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(disclosure).toHaveAttribute("aria-expanded", "false");
  await expect(disclosure).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(disclosure).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(disclosure).toHaveAttribute("aria-expanded", "false");

  await page.keyboard.press("Space");
  await expect(disclosure).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(disclosure).toHaveAttribute("aria-expanded", "false");

  const panelId = await disclosure.getAttribute("aria-controls");
  const submenu = page.locator(`#${panelId}`);
  await expect(submenu).toHaveAttribute("hidden", "");

  await page.keyboard.press("ArrowDown");
  await expect(disclosure).toHaveAttribute("aria-expanded", "true");
  await expect(submenu).not.toHaveAttribute("hidden", "");

  const links = submenu.locator("[data-slot='site-header-link']");
  await expect(links.nth(0)).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(links.nth(1)).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(links.nth(0)).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(disclosure).toHaveAttribute("aria-expanded", "false");
  await expect(disclosure).toBeFocused();
});

test("the mobile disclosure links aria-controls and gives the focus back on Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto(STORY);

  const toggle = page.locator("#storybook-root [data-slot='site-header-toggle']");
  await expect(toggle).toBeVisible();

  const panelId = await toggle.getAttribute("aria-controls");
  expect(panelId).toBeTruthy();
  const panel = page.locator(`#${panelId}`);
  await expect(panel).toHaveCount(1);
  await expect(panel).toHaveAttribute("hidden", "");

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(panel).not.toHaveAttribute("hidden", "");

  await page.keyboard.press("ArrowDown");
  const links = panel.locator("[data-slot='site-header-link']");
  await expect(links.nth(0)).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("the links on the maroon bar paint their focus ring in the light surface token", async ({
  page,
}) => {
  await page.goto(STORY);
  await expect(page.locator("#storybook-root [data-slot='site-header']")).toBeVisible();

  await page.keyboard.press("Tab");
  const colors = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.color = "var(--brand-surface-0)";
    document.body.append(probe);
    const surface = getComputedStyle(probe).color;
    probe.remove();
    const active = document.activeElement as HTMLElement;
    return {
      slot: active.getAttribute("data-slot"),
      surface,
      shadow: getComputedStyle(active).boxShadow,
    };
  });

  expect(colors.slot).toBe("site-header-brand");
  expect(colors.shadow).toContain(colors.surface);
});
