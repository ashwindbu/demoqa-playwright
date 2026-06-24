import { Page } from '@playwright/test';

export class DynamicPropertiesPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.locator('text="Dynamic Properties"').click();
  }

  async waitForVisibleButton() {
    await this.page.waitForSelector('#visibleAfter', { state: 'visible' });
  }

  async getVisibleButtonText() {
    return this.page.locator('#visibleAfter').innerText();
  }
}
