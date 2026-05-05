import expect from '@playwright/test';

export class SignupPage {
    constructor(page){
        this.page = page;
        this.nameInput = page.getByPlaceholder('Name');
        this.emailInput = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.getByRole('button', { name: 'Signup' });
    }

    async signUp(name,email)
    {        
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupButton.click();
    }
}