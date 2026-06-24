import { Page } from '@playwright/test';

export class ButtonsPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.locator('text="Buttons"').click();
  }

  async doubleClick() {
    await this.page.locator('#doubleClickBtn').dblclick();
  }

  async rightClick() {
    await this.page.locator('#rightClickBtn').click({ button: 'right' });
  }

  async click() {
    await this.page.locator('text="Click Me"').click();
  }

  async getDoubleClickMessage() {
    return this.page.locator('#doubleClickMessage').innerText();
  }

  async getRightClickMessage() {
    return this.page.locator('#rightClickMessage').innerText();
  }

  async getDynamicClickMessage() {
    return this.page.locator('#dynamicClickMessage').innerText();
  }
}
