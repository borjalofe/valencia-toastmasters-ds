import { expect, test } from "@playwright/test";
import { STORYBOOK_URL } from "../../../playwright.config";
import { checkAriaSnapshot } from "../utils/aria";
import { checkA11y, waitForStorybookA11yRun } from "../utils/axe";

function storyUrl(id: string, args: string): string {
  return `${STORYBOOK_URL}/iframe.html?id=${id}&viewMode=story&args=${args}`;
}

/** La entrada anima opacidad y escala: la caja se mide cuando `scale` vuelve a none. */
async function waitForOpenContent(page: import("@playwright/test").Page, selector: string) {
  const content = page.locator(selector);
  await expect(content).toBeVisible();
  await expect.poll(async () => content.evaluate((el) => getComputedStyle(el).scale)).toBe("none");
  return content;
}

test("the DropdownMenu story passes axe with zero violations", async ({ page }) => {
  // Con `modal` en false el resto de la página sigue expuesto a lectores de
  // pantalla, así que axe audita el menú abierto sin el aria-hidden que Radix
  // pone en el árbol de la story cuando el menú es modal.
  await page.goto(storyUrl("overlays-dropdownmenu--default", "defaultOpen:true;modal:false"));

  await expect(page.getByRole("menu")).toBeVisible();
  await waitForStorybookA11yRun(page);
  await checkA11y(page);
});

test("the modal DropdownMenu hides the rest of the page from assistive technology", async ({
  page,
}) => {
  await page.goto(storyUrl("overlays-dropdownmenu--default", "defaultOpen:true"));

  await expect(page.getByRole("menu")).toBeVisible();
  await expect(page.locator("#storybook-root")).toHaveAttribute("aria-hidden", "true");
});

test("the DropdownMenu story keeps its ARIA tree", async ({ page }) => {
  await page.goto(storyUrl("overlays-dropdownmenu--default", "defaultOpen:true"));

  await expect(page.getByRole("menu")).toBeVisible();
  await checkAriaSnapshot(page, "dropdown-menu");
});

test("the DropdownMenu content sits on the 1000 layer under the trigger", async ({ page }) => {
  await page.goto(storyUrl("overlays-dropdownmenu--default", "defaultOpen:true;side:bottom"));

  const content = await waitForOpenContent(page, '[data-slot="dropdown-menu-content"]');
  await expect(content).toHaveCSS("z-index", "1000");
  await expect(content).toHaveAttribute("data-side", "bottom");

  const trigger = page.locator('[data-slot="dropdown-menu-trigger"]');
  const cajaTrigger = await trigger.boundingBox();
  const cajaContenido = await content.boundingBox();
  if (!cajaTrigger || !cajaContenido) {
    throw new Error("El trigger o el contenido de DropdownMenu no tienen caja medible");
  }
  expect(cajaContenido.y).toBeCloseTo(cajaTrigger.y + cajaTrigger.height + 4, 0);
});

test("the disabled item paints its text with --muted-foreground", async ({ page }) => {
  await page.goto(storyUrl("overlays-dropdownmenu--default", "defaultOpen:true"));

  await expect(page.getByRole("menu")).toBeVisible();
  const archivar = page.getByRole("menuitem", { name: "Archivar" });
  await expect(archivar).toHaveAttribute("aria-disabled", "true");

  // El texto usa el token, no un color literal.
  const muted = await page.evaluate(() => {
    const sonda = document.createElement("div");
    sonda.style.color = "var(--muted-foreground)";
    document.body.append(sonda);
    const valor = getComputedStyle(sonda).color;
    sonda.remove();
    return valor;
  });
  await expect(archivar).toHaveCSS("color", muted);
});

test("the destructive item paints its highlight with --destructive and --destructive-foreground", async ({
  page,
}) => {
  await page.goto(storyUrl("overlays-dropdownmenu--destructivo", "defaultOpen:true"));

  await expect(page.getByRole("menu")).toBeVisible();
  const eliminar = page.getByRole("menuitem", { name: "Eliminar" });
  await eliminar.hover();
  await expect(eliminar).toHaveAttribute("data-highlighted", "");

  // El resaltado se pinta con el token, no con un color literal.
  const destructivo = await page.evaluate(() => {
    const sonda = document.createElement("div");
    sonda.style.backgroundColor = "var(--destructive)";
    document.body.append(sonda);
    const valor = getComputedStyle(sonda).backgroundColor;
    sonda.remove();
    return valor;
  });
  await expect(eliminar).toHaveCSS("background-color", destructivo);
  await expect(eliminar).toHaveCSS(
    "color",
    await page.evaluate(() => {
      const sonda = document.createElement("div");
      sonda.style.color = "var(--destructive-foreground)";
      document.body.append(sonda);
      const valor = getComputedStyle(sonda).color;
      sonda.remove();
      return valor;
    }),
  );
});
