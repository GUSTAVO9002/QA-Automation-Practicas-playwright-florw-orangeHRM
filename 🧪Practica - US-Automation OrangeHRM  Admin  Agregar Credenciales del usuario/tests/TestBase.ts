/* eslint-disable @typescript-eslint/no-unused-vars */
import { test as driver, type Expect } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";
import { AddSystemUserPages } from "@pages/AddSystemUserPage";

const test = driver.extend<{ 
	loginPage: LoginPage
	expect: Expect
	addUserPage: AddSystemUserPages
	// dashboard: DashboardPage
}>({
		expect: async ({}, use) => await use(test.expect),
		loginPage: async ({ page }, use) => await use(new LoginPage(page)),
		addUserPage: async ({ page }, use) => await use(new AddSystemUserPages(page))
	 // dashboard: async ({ page }, use) => await use(new DashboardPage(page))
});
export { test };
export const expect = test.expect; 