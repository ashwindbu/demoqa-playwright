import { test, expect } from '@playwright/test';
import { WelcomePage } from '../../pages/WelcomePage';
import { TextBoxPage } from '../../pages/elements/TextBoxPage';

test.describe('Text Box', () => {
  test.beforeEach(async ({ page }) => {
    await new WelcomePage(page).goto();
    await new WelcomePage(page).clickElements();
  });

  test('fill and submit form, verify output', async ({ page }) => {
    const textBox = new TextBoxPage(page);
    await textBox.navigate();
    await textBox.fillForm('John Doe', 'john@example.com', '123 Current St', '456 Permanent Ave');
    await textBox.submit();

    expect(page.url()).toContain('/text-box');
    expect(await textBox.getOutputName()).toContain('John Doe');
    expect(await textBox.getOutputEmail()).toContain('john@example.com');
  });
});
