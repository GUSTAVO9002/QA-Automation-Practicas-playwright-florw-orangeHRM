import { test } from "@TestBase";

test.describe("US -PQT-11: Admin|  Agregar credenciales de usuario al empleado | QA Automatio 24/05/26", () => {
	test.beforeEach(async ({ loginPage, addUserPage }) => {
		await loginPage.loginSucces();
		await addUserPage.gotoAdmintab();
    });

	test("TC - PQT-11: Should add user credentials for employee", async ({ addUserPage }) => {
		await addUserPage.gotoSaveSystemUser();
		await addUserPage.fillAddUserFields({
			userRole: 'Admin', 
			EmployeeName: 'Peter',
			status: 'Enabled',
			username: 'PeterCrack',
			password: 'PeterCrack12345',
			confirmPassword: 'PeterCrack12345'
		});
	});
});
