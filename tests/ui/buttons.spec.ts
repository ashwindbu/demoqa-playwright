import { test, expect } from '@playwright/test';
import { WelcomePage } from '../../pages/WelcomePage';
import { ButtonsPage } from '../../pages/elements/ButtonsPage';

test.describe('Buttons', () => {
  test.beforeEach(async ({ page }) => {
    await new WelcomePage(page).goto();
    await new WelcomePage(page).clickElements();
  });

  test('single click', async ({ page }) => {
    const buttons = new ButtonsPage(page);
    await buttons.navigate();
    await buttons.click();
    expect(await buttons.getDynamicClickMessage()).toBe('You have done a dynamic click');
  });

  test('double click', async ({ page }) => {
    const buttons = new ButtonsPage(page);
    await buttons.navigate();
    await buttons.doubleClick();
    expect(await buttons.getDoubleClickMessage()).toBe('You have done a double click');
  });

  test('right click', async ({ page }) => {
    const buttons = new ButtonsPage(page);
    await buttons.navigate();
    await buttons.rightClick();
    expect(await buttons.getRightClickMessage()).toBe('You have done a right click');
  });
});
