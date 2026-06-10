import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("loads with five columns and seed cards", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Project Board" })).toBeVisible();
  await expect(page.getByTestId("column-col-backlog")).toBeVisible();
  await expect(page.getByTestId("column-col-todo")).toBeVisible();
  await expect(page.getByTestId("column-col-in-progress")).toBeVisible();
  await expect(page.getByTestId("column-col-review")).toBeVisible();
  await expect(page.getByTestId("column-col-done")).toBeVisible();
  await expect(page.getByText("Research competitors")).toBeVisible();
});

test("adds a card to a column", async ({ page }) => {
  const column = page.getByTestId("column-col-todo");
  await column.getByRole("button", { name: "+ Add card" }).click();
  await column.getByPlaceholder("Card title").fill("E2E test card");
  await column.getByPlaceholder("Details (optional)").fill("Added via Playwright");
  await column.getByRole("button", { name: "Add card" }).click();

  await expect(page.getByText("E2E test card")).toBeVisible();
  await expect(page.getByText("Added via Playwright")).toBeVisible();
});

test("deletes a card", async ({ page }) => {
  page.on("dialog", (dialog) => dialog.accept());
  const card = page.getByTestId("card-c4");
  await card.getByRole("button", { name: "Delete Set up Next.js project" }).click();
  await expect(page.getByText("Set up Next.js project")).not.toBeVisible();
});

test("renames a column", async ({ page }) => {
  await page.getByTestId("column-title-col-review").click();
  const input = page.getByTestId("column-title-input-col-review");
  await input.fill("QA");
  await input.press("Enter");
  await expect(page.getByTestId("column-title-col-review")).toHaveText(/QA/);
});

test("drags a card to another column", async ({ page }) => {
  const dragHandle = page.getByRole("button", {
    name: "Drag Wireframe board layout",
  });
  const targetColumn = page.getByTestId("column-col-done");

  const handleBox = await dragHandle.boundingBox();
  const targetBox = await targetColumn.boundingBox();
  expect(handleBox).not.toBeNull();
  expect(targetBox).not.toBeNull();

  await page.mouse.move(
    handleBox!.x + handleBox!.width / 2,
    handleBox!.y + handleBox!.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    targetBox!.x + targetBox!.width / 2,
    targetBox!.y + 80,
    { steps: 15 },
  );
  await page.mouse.up();

  const doneColumn = page.getByTestId("column-col-done");
  await expect(
    doneColumn.getByText("Wireframe board layout"),
  ).toBeVisible();
});
