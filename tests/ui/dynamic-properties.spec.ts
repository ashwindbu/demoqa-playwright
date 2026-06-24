import { test, expect } from '@playwright/test';
import { WelcomePage } from '../../pages/WelcomePage';
import { DynamicPropertiesPage } from '../../pages/elements/DynamicPropertiesPage';

test.describe('Dynamic Properties', () => {
  test.beforeEach(async ({ page }) => {
    await new WelcomePage(page).goto();
    await new WelcomePage(page).clickElements();
  });

  test('button appears after 5 seconds', async ({ page }) => {
    const dynPage = new DynamicPropertiesPage(page);
    await dynPage.navigate();
    await dynPage.waitForVisibleButton();

    expect(page.url()).toContain('/dynamic-properties');
    expect(await dynPage.getVisibleButtonText()).toBe('Visible After 5 Seconds');
  });
});
