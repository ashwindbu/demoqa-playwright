import { Page } from '@playwright/test';

export class RadioButtonPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.locator('text="Radio Button"').click();
  }

  async selectYes() {
    await this.page.locator('text="Yes"').check();
  }

  async selectImpressive() {
    await this.page.locator('text="Impressive"').click();
  }

  async getSelectedText() {
    return this.page.locator('.text-success').innerText();
  }
}
