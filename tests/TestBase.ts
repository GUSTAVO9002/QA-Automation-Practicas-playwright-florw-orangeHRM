import {test as dirver } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";

dirver.extend<{ 
	loginPage: LoginPage
	// dashboard: DashboardPage
	 }>({
	loginPage: async ({ page }, use) => await use(new LoginPage(page)),
	// dashboard: async ({ page }, use) => await use(new DashboardPage(page)),
});