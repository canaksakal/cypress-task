import BasePage from "./base.page";

const NEXT_PAGE_BUTTON = 'li.page-item:not(.disabled) [data-test="pagination-next"]';

class InvoicePage extends BasePage {
  constructor() {
    super("/account/invoices");
  }

  elements = {
    table: () => cy.get("table"),
    rows: () => cy.get("table tbody tr"),
    tableBody: () => cy.get("table tbody"),
  };

  interceptInvoices() {
    cy.intercept({ method: "GET", pathname: "/invoices" }).as("getInvoices");
    return this;
  }

  waitForTableLoaded() {
    cy.wait("@getInvoices");
    this.elements.table().should("be.visible");
    this.elements.rows().should("have.length.greaterThan", 0);
    return this;
  }

  openInvoices() {
    this.interceptInvoices().visit();
    return this.waitForTableLoaded();
  }

  getInvoiceNumbers() {
    return this.elements
      .tableBody()
      .invoke("text")
      .then((text) => text.match(/INV-\d+/g) || []);
  }

  findInvoice(invoiceNumber) {
    this.getInvoiceNumbers().then((numbers) => {
      if (numbers.includes(invoiceNumber)) {
        return;
      }

      cy.get("body").then(($body) => {
        const $next = $body.find(NEXT_PAGE_BUTTON);
        if (!$next.length) {
          throw new Error(`Invoice "${invoiceNumber}" was not found on any invoices page`);
        }

        cy.wrap($next).click();
        this.waitForTableLoaded();
        this.findInvoice(invoiceNumber);
      });
    });
    return this;
  }

  waitForInvoice(invoiceNumber) {
    return this.openInvoices().findInvoice(invoiceNumber);
  }
}

export default new InvoicePage();
