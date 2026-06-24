import { test, expect } from '@playwright/test';
import { WelcomePage } from '../../pages/WelcomePage';
import { RadioButtonPage } from '../../pages/elements/RadioButtonPage';

test.describe('Radio Button', () => {
  test.beforeEach(async ({ page }) => {
    await new WelcomePage(page).goto();
    await new WelcomePage(page).clickElements();
  });

  test('select Yes', async ({ page }) => {
    const radioPage = new RadioButtonPage(page);
    await radioPage.navigate();
    await radioPage.selectYes();
    expect(await radioPage.getSelectedText()).toBe('Yes');
  });

  test('select Impressive', async ({ page }) => {
    const radioPage = new RadioButtonPage(page);
    await radioPage.navigate();
    await radioPage.selectImpressive();
    expect(await radioPage.getSelectedText()).toBe('Impressive');
  });
});
