import BasePage from "./base.page";

class CartPage extends BasePage {
  constructor() {
    super("/checkout");
  }

  elements = {
    cartComponent: () => cy.get("app-cart"),
    rowFor: (productName) =>
      cy.contains('[data-test="product-title"]', productName).closest("tr"),
  };

  open() {
    this.visit();
    this.elements.cartComponent().should("exist");
    return this;
  }

  verifyItem(productName, quantity) {
    this.elements
      .rowFor(productName)
      .find('[data-test="product-quantity"]')
      .should("have.value", String(quantity));
    return this;
  }
}

export default new CartPage();
