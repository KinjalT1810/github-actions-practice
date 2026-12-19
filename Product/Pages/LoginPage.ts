import { Login_locators } from "../Locators/Loginlocators";
import { ElementHelper } from "../../Utils/elementHelper";
import type { Page } from "@playwright/test";

export class LoginPage {
    constructor(private readonly page: Page) {}

    async navigateToLoginPage(): Promise<void> {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }

    async enterUsername(username: string): Promise<void> {
        await ElementHelper.clearAndEnterInTextField(this.page, Login_locators.username_input, username);
    }

    async enterPassword(password: string): Promise<void> {
        await ElementHelper.clearAndEnterInTextField(this.page, Login_locators.password_input, password);
    }

    async clickLoginButton(): Promise<void> {
        await ElementHelper.clickElement(this.page, Login_locators.login_button);
    }
}
