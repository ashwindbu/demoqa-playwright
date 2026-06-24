import { Page } from '@playwright/test';

export class WelcomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async clickElements() {
    await this.page.locator('text="Elements"').click();
  }

  async clickForms() {
    await this.page.locator('text="Forms"').click();
  }

  async clickAlerts() {
    await this.page.locator('text="Alerts, Frame & Windows"').click();
  }

  async clickWidgets() {
    await this.page.locator('text="Widgets"').click();
  }

  async clickInteractions() {
    await this.page.locator('text="Interactions"').click();
  }

  async clickBookStore() {
    await this.page.locator('text="Book Store Application"').click();
  }
}
