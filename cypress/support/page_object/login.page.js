import BasePage from "./base.page";

class LoginPage extends BasePage {
  constructor() {
    super("/auth/login");
  }

  elements = {
    inputEmail: () => cy.get('[data-test="email"]'),
    inputPassword: () => cy.get('[data-test="password"]'),
    btnSubmit: () => cy.get('[data-test="login-submit"]'),
  };

  enterEmail(email) {
    this.elements.inputEmail().clear().type(email);
    return this;
  }

  enterPassword(password) {
    this.elements.inputPassword().clear().type(password, { log: false });
    return this;
  }

  submit() {
    this.elements.btnSubmit().click();
    return this;
  }

  login({ email, password }) {
    return this.enterEmail(email).enterPassword(password).submit();
  }

  waitForLoggedIn() {
    this.header.elements.userMenu().should("be.visible");
    return this;
  }

  loginAs(credentials) {
    return this.visit().login(credentials).waitForLoggedIn();
  }
}

export default new LoginPage();
