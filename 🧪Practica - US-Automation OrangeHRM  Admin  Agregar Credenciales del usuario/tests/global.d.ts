import type { LoginPage } from './pages/LoginPage';
import type { AddSystemUserPages } from './pages/AddSystemUserPage';

declare global {
  namespace PlaywrightTest {
    interface Fixtures {
      loginPage: LoginPage;
      addUserPage: AddSystemUserPages;
    }
  }
}

export {};
