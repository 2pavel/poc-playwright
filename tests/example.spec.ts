import { test, expect } from "../playwright/fixtures";

test("has title", async ({ homePage }) => {
  await expect(homePage.page).toHaveTitle("Automation Testing Practice");
});
