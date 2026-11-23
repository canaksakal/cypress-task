import BasePage from "./base.page";

class LanguagePage extends BasePage {
  constructor() {
    super("/");
  }

  elements = {
    filterHeadings: () => cy.get("#filters h4"),
  };

  open() {
    this.visit();
    this.elements.filterHeadings().should("have.length.greaterThan", 0);
    return this;
  }

  getFilterHeadings() {
    return this.elements
      .filterHeadings()
      .then(($headings) => Cypress._.map($headings, (heading) => heading.textContent.trim()));
  }
}

export default new LanguagePage();
