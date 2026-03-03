import { Locator, Page } from "@playwright/test";

export class PerformanceTableComponent {
  private page: Page;
  
  private table: Locator;

  constructor(page: Page) {
    this.page = page;
    this.table = this.page.locator("#performance-table");
  }
}