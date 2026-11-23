export default class HeaderComponent {
  elements = {
    userMenu: () => cy.get('[data-test="nav-menu"]'),
    cartQuantity: () => cy.get('[data-test="cart-quantity"]'),
    languageSelect: () => cy.get('[data-test="language-select"]'),
    languageOption: (code) => cy.get(`[data-test="lang-${code}"]`),
    navLinks: {
      home: () => cy.get('[data-test="nav-home"]'),
      categories: () => cy.get('[data-test="nav-categories"]'),
      contact: () => cy.get('[data-test="nav-contact"]'),
      signIn: () => cy.get('[data-test="nav-sign-in"]'),
    },
  };

  waitForCartQuantity(quantity) {
    this.elements.cartQuantity().should("have.text", String(quantity));
    return this;
  }

  getCurrentLanguageCode() {
    return this.elements
      .languageSelect()
      .invoke("text")
      .invoke("trim")
      .should("match", /^[A-Z]{2}$/)
      .invoke("toLowerCase");
  }

  changeLanguageTo(code) {
    this.elements.languageSelect().should("be.visible").click();
    this.elements.languageOption(code).should("be.visible").click();
    this.elements.languageSelect().invoke("text").invoke("trim").should("eq", code.toUpperCase());
    return this;
  }
}
