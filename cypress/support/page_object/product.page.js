import BasePage from "./base.page";

class ProductPage extends BasePage {
  constructor() {
    super("/product");
  }

  elements = {
    quantityInput: () => cy.get('[data-test="quantity"]'),
    addToCartButton: () => cy.get('[data-test="add-to-cart"]'),
  };

  openById(productId) {
    cy.visit(`${this.path}/${productId}`);
    return this.waitForLoaded();
  }

  waitForLoaded() {
    this.elements.addToCartButton().should("be.visible");
    return this;
  }

  addToCart(quantity) {
    cy.intercept({ method: "POST", pathname: /^\/carts\/[^/]+$/ }).as(
      "addToCart",
    );

    this.elements
      .quantityInput()
      .should("be.enabled")
      .type(`{selectall}${quantity}`)
      .should("have.value", String(quantity));
    this.elements.addToCartButton().click();

    cy.wait("@addToCart").its("response.statusCode").should("eq", 200);
    this.header.waitForCartQuantity(quantity);
    return this;
  }
}

export default new ProductPage();
