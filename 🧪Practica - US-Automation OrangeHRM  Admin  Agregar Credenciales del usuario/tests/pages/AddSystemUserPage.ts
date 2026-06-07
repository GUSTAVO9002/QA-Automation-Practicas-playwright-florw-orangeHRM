import type { Page, Locator } from "@playwright/test";
import { SuperPage } from "./SuperPage";

export class AddSystemUserPages extends SuperPage {
	adminTab: Locator;
	addButton: Locator;
	userRoleOptionDropdown: Locator;
	employeeNameInputDropdown: Locator;
	usernameInput: Locator;
	passwordInput: Locator;
	statusOptionDropdown: Locator;
	confirmPasswordInput: Locator;
	saveButton: Locator;
	
	constructor(page: Page) {
		super(page);
		this.adminTab = page.locator('.oxd-main-menu').getByText('Admin', { exact: true});
		this.addButton = page.locator('button', { hasText: 'Add' });
	
	this.userRoleOptionDropdown = page.locator('.oxd-grid-item', { hasText: 'User Role' });
	this.employeeNameInputDropdown = page.locator('.oxd-grid-item', { hasText: 'Employee Name' });
	this.statusOptionDropdown = page.locator('.oxd-grid-item', { hasText: 'Status' });
	this.usernameInput = page.locator('.oxd-grid-item', { hasText: 'Username' });
	this.passwordInput = page.locator('.oxd-grid-item', { hasText: 'Password' });
	this.confirmPasswordInput = page.locator('.oxd-grid-item', { hasText: 'Confirm Password' });
		this.saveButton = page.locator('button[type=submit]', { hasText: 'Save' });
	}

	async fillAddUserFields(arg: {
		userRole: 'Admin' | 'ESS',
		EmployeeName: string,
		status: 'Enabled' | 'Disable',
		username: string,
		password: string,
		confirmPassword: string
	}) {
		if (arg){
           arg.userRole && await this.selectDropdownOption(this.userRoleOptionDropdown, arg.userRole);
		   arg.EmployeeName && await this.selectDropdownInput(this.employeeNameInputDropdown, arg.EmployeeName);
		   arg.status && await this.selectDropdownOption(this.statusOptionDropdown, arg.status);
		   arg.username && await this.input(this.usernameInput).fill(arg.username);
		   arg.password && await this.input(this.passwordInput).fill (arg.password);
		   arg.confirmPassword && await this.input(this.confirmPasswordInput).fill(arg.confirmPassword);
		}
	    await this.saveButton.click();
	}

	async gotoAdmintab() {
		await this.adminTab.click();
		await this.expect(this.page).toHaveURL('index.php/admin/viewSystemUsers');
	}

	async gotoSaveSystemUser() {
		await this.addButton.click();
		await this.expect(this.page).toHaveURL('index.php/admin/saveSystemUser');
	}

}
