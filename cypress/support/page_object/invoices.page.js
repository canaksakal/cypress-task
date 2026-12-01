import BasePage from "./base.page";
import { getTableData, findRowBy } from "../helpers/table.helper";

const TABLE = "table";
const NEXT_PAGE_BUTTON =
  'li.page-item:not(.disabled) [data-test="pagination-next"]';

export const INVOICE_COLUMNS = {
  number: "Invoice Number",
  address: "Billing Address",
  date: "Invoice Date",
  total: "Total",
};

class InvoicePage extends BasePage {
  constructor() {
    super("/account/invoices");
  }

  elements = {
    table: () => cy.get(TABLE),
    rows: () => cy.get(`${TABLE} tbody tr`),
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
    return getTableData(TABLE).then((rows) =>
      rows.map((row) => row[INVOICE_COLUMNS.number]),
    );
  }

  getInvoiceRow(invoiceNumber) {
    return getTableData(TABLE).then((rows) => {
      const row = findRowBy(rows, INVOICE_COLUMNS.number, invoiceNumber);
      expect(row, `Invoice "${invoiceNumber}" row`).to.exist;
      return row;
    });
  }

  verifyInvoice(invoiceNumber, expected) {
    this.getInvoiceRow(invoiceNumber).then((row) => {
      Object.entries(expected).forEach(([column, value]) => {
        expect(row, `Invoice "${invoiceNumber}" row`).to.have.property(column);
        expect(row[column], `Invoice "${invoiceNumber}" ${column}`).to.eq(
          value,
        );
      });
    });
    return this;
  }

  findInvoice(invoiceNumber) {
    this.getInvoiceNumbers().then((numbers) => {
      if (numbers.includes(invoiceNumber)) {
        return;
      }

      cy.get("body").then(($body) => {
        const $next = $body.find(NEXT_PAGE_BUTTON);
        if (!$next.length) {
          throw new Error(
            `Invoice "${invoiceNumber}" was not found on any invoices page`,
          );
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
