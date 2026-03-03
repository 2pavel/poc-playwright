import { test as base } from "@playwright/test";
import { HomePage } from "../pom/home/home.page";

type Pages = {
  homePage: HomePage;
};

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await page.goto("/");
    const homePage = new HomePage(page);
    await use(homePage);
  },
});

export * from "@playwright/test";