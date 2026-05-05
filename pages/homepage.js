import expect from '@playwright/test';


export class HomePage {
    constructor(page) {
        this.page = page;
        this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    }

    async goto() {
        await this.page.goto('https://automationexercise.com/');
        // await expect(this.page).toHaveTitle(/Automation Exercise/);
    }
    async clickSignupLogin() {
        await this.signupLoginLink.click();
    }

}