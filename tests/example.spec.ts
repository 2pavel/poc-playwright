// import { test, expect } from "@playwright/test";
import { test, expect } from "../playwright/fixtures";

test("has title", async ({ homePage }) => {
  // await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(homePage.page).toHaveTitle("Automation Testing Practice");
});
