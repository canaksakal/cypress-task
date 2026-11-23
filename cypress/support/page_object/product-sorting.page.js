import BasePage from "./base.page";
import { isSorted } from "../helpers/sorting.helper";

const toText = (el) => el.textContent.trim();
const toPrice = (el) => parseFloat(el.textContent.replace(/[^\d.]/g, ""));

class ProductSortingPage extends BasePage {
  constructor() {
    super("/");
  }

  elements = {
    sortingSelect: () => cy.get('[data-test="sort"]'),
    productNames: () => cy.get('[data-test="product-name"]'),
    productPrices: () => cy.get('[data-test="product-price"]'),
  };

  readers = {
    names: { elements: () => this.elements.productNames(), parse: toText },
    prices: { elements: () => this.elements.productPrices(), parse: toPrice },
  };

  open() {
    this.visit();
    this.elements.sortingSelect().should("be.visible");
    this.waitForProductsDisplayed();
    return this;
  }

  selectSortingOption(value) {
    cy.intercept({ pathname: "/products" }, (req) => {
      if (req.body?.sort === value) {
        req.alias = "sortedProducts";
      }
    });
    this.elements.sortingSelect().select(value);
    cy.wait("@sortedProducts").its("response.statusCode").should("eq", 200);
    return this;
  }

  waitForProductsDisplayed() {
    this.elements.productNames().first().should("be.visible");
    return this;
  }

  getReader(read) {
    const reader = this.readers[read];
    if (!reader) {
      throw new Error(`Unknown sorting field "${read}"`);
    }
    return reader;
  }
  
  waitForSorted({ read, compare }, sortingType) {
    const { elements, parse } = this.getReader(read);
    let values = [];

    return elements()
      .should(($els) => {
        values = Cypress._.map($els, parse);
        expect(values.length, "number of products").to.be.greaterThan(1);
        expect(isSorted(values, compare), `Products are ordered by "${sortingType}"`).to.be.true;
      })
      .then(() => values);
  }
}

export default new ProductSortingPage();
