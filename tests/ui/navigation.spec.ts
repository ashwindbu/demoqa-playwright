import { test, expect } from '@playwright/test';
import { WelcomePage } from '../../pages/WelcomePage';

test.describe('Navigation', () => {
  let welcome: WelcomePage;

  test.beforeEach(async ({ page }) => {
    welcome = new WelcomePage(page);
    await welcome.goto();
  });

  test('navigate to Elements', async ({ page }) => {
    await welcome.clickElements();
    expect(page.url()).toContain('/elements');
  });

  test('navigate to Forms', async ({ page }) => {
    await welcome.clickForms();
    expect(page.url()).toContain('/forms');
  });

  test('navigate to Alerts', async ({ page }) => {
    await welcome.clickAlerts();
    expect(page.url()).toContain('/alertsWindows');
  });

  test('navigate to Widgets', async ({ page }) => {
    await welcome.clickWidgets();
    expect(page.url()).toContain('/widgets');
  });

  test('navigate to Interactions', async ({ page }) => {
    await welcome.clickInteractions();
    expect(page.url()).toContain('/interaction');
  });

  test('navigate to Book Store', async ({ page }) => {
    await welcome.clickBookStore();
    expect(page.url()).toContain('/books');
  });
});
