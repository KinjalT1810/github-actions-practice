import { expect, test } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import * as loginData from "../../Testdata/Logindata.json";

test("logs in with valid credentials", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.enterUsername(loginData.ValidLogin.username);
  await loginPage.enterPassword(loginData.ValidLogin.password);
  await loginPage.clickLoginButton();

  await expect(page).toHaveURL(/logged-in-successfully/);
  await expect(page.getByRole("heading", { name: "Logged In Successfully" })).toBeVisible();
});
