import { test, expect } from '@playwright/test';
import { WelcomePage } from '../../pages/WelcomePage';
import { CheckBoxPage } from '../../pages/elements/CheckBoxPage';

test.describe('Check Box', () => {
  test.beforeEach(async ({ page }) => {
    await new WelcomePage(page).goto();
    await new WelcomePage(page).clickElements();
  });

  test('check Home selects all items', async ({ page }) => {
    const checkBox = new CheckBoxPage(page);
    await checkBox.navigate();
    await checkBox.checkHome();

    expect(page.url()).toContain('/checkbox');
    const checked = await checkBox.getCheckedItems();
    expect(checked.length).toBeGreaterThan(0);
  });
});
