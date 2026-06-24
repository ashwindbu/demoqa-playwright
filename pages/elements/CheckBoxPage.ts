import { Page } from '@playwright/test';

export class CheckBoxPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.locator('text="Check Box"').click();
  }

  async checkHome() {
    await this.page.locator('[aria-label="Select Home"]').click();
  }

  async getCheckedItems() {
    return this.page.locator('.text-success').allInnerTexts();
  }
}
