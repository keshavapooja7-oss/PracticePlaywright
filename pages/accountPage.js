export class AccountPage {
  constructor(page) {
    this.page = page;
    this.passwordInput = page.getByLabel('Password');
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
  }

  async fillAccountInfo(password, state, city, zipcode, phone) {
    await this.passwordInput.fill(password);
    await this.page.getByLabel('State').fill(state);
    await this.page.getByLabel('City').fill(city);
    await this.page.locator('[data-qa="zipcode"]').fill(zipcode);
    await this.page.getByLabel('Mobile Number').fill(phone);
  }

  async submit() {
    await this.createAccountButton.click();
  }
}
