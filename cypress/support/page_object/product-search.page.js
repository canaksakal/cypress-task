import BasePage from "./base.page";

class ProductSearchPage extends BasePage {
  constructor() {
    super("/");
  }

  elements = {
    searchInput: () => cy.get('[data-test="search-query"]'),
    searchSubmit: () => cy.get('[data-test="search-submit"]'),
    searchCaption: () => cy.get('[data-test="search-caption"]'),
    productNames: () => cy.get('[data-test="product-name"]'),
    noResults: () => cy.get('[data-test="no-results"]'),
  };

  open() {
    this.visit();
    this.elements.productNames().should("have.length.greaterThan", 0);
    return this;
  }

  interceptSearch() {
    cy.intercept({ pathname: "/products/search" }).as("searchProducts");
    return this;
  }

  searchFor(product) {
    this.interceptSearch();
    this.elements.searchInput().should("be.visible").clear().type(product);
    this.elements.searchSubmit().click();
    return this;
  }

  waitForSearchResults(product) {
    cy.wait("@searchProducts").its("response.statusCode").should("eq", 200);
    this.elements.searchCaption().should("be.visible").and("contain", product);
    return this;
  }

  getSearchCaption() {
    return this.elements.searchCaption().invoke("text").invoke("trim");
  }
}

export default new ProductSearchPage();
