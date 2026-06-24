import { Page } from '@playwright/test';

export class TextBoxPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.locator('text="Text Box"').click();
  }

  async fillForm(fullName: string, email: string, currentAddress: string, permanentAddress: string) {
    await this.page.locator('#userName').fill(fullName);
    await this.page.locator('#userEmail').fill(email);
    await this.page.locator('#currentAddress').fill(currentAddress);
    await this.page.locator('#permanentAddress').fill(permanentAddress);
  }

  async submit() {
    await this.page.locator('#submit').click();
  }

  async getOutputName() {
    return this.page.locator('#name').innerText();
  }

  async getOutputEmail() {
    return this.page.locator('#email').innerText();
  }
}
