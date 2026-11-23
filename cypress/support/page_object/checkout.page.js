import BasePage from "./base.page";

const INVOICE_NUMBER = /INV-\d+/;

class CheckoutPage extends BasePage {
  constructor() {
    super("/checkout");
  }

  elements = {
    proceedFromCart: () => cy.get('[data-test="proceed-1"]'),
    proceedFromSignIn: () => cy.get('[data-test="proceed-2"]'),
    proceedFromAddress: () => cy.get('[data-test="proceed-3"]'),
    addressField: (name) => cy.get(`[data-test="${name}"]`),
    paymentMethod: () => cy.get('[data-test="payment-method"]'),
    finishButton: () => cy.get('[data-test="finish"]'),
    paymentSuccess: () => cy.get('[data-test="payment-success-message"]'),
    orderConfirmation: () => cy.get("#order-confirmation"),
  };

  trackRequests(pathname) {
    const tracker = { pathname, pending: 0, lastActivity: 0 };

    cy.intercept({ method: "GET", pathname }, (req) => {
      tracker.pending += 1;
      tracker.lastActivity = Date.now();
      req.on("after:response", () => {
        tracker.pending -= 1;
        tracker.lastActivity = Date.now();
      });
    });

    return tracker;
  }

  markActivity(tracker) {
    cy.then(() => {
      tracker.lastActivity = Date.now();
    });
    return this;
  }

  waitForRequestsToSettle(
    tracker,
    { quietPeriodMs = 1000, timeout = 10000 } = {},
  ) {
    cy.wrap(null, { log: false, timeout }).should(() => {
      expect(tracker.pending, `pending ${tracker.pathname} requests`).to.eq(0);
      expect(
        Date.now() - tracker.lastActivity,
        `ms since last ${tracker.pathname} request`,
      ).to.be.greaterThan(quietPeriodMs);
    });
    return this;
  }

  proceedToCheckout() {
    this.elements.proceedFromCart().should("be.visible").click();
    return this;
  }

  continueFromSignIn() {
    this.profileRequests = this.trackRequests("/users/me");

    this.elements
      .proceedFromSignIn()
      .should("be.visible")
      .and("be.enabled")
      .click();
    return this.markActivity(this.profileRequests);
  }

  fillFields(fields) {
    Object.entries(fields).forEach(([field, value]) => {
      this.elements
        .addressField(field)
        .should("be.visible")
        .then(($input) => {
          if ($input.is("select")) {
            cy.wrap($input).select(value);
          } else {
            cy.wrap($input).clear().type(value);
          }
        });
    });
    return this;
  }

  verifyFields(fields) {
    Object.entries(fields).forEach(([field, value]) => {
      this.elements.addressField(field).then(($input) => {
        if ($input.is("select")) {
          cy.wrap($input)
            .find("option:selected")
            .invoke("text")
            .invoke("trim")
            .should("eq", value);
        } else {
          cy.wrap($input).should("have.value", value);
        }
      });
    });
    return this;
  }

  fillBillingAddress(address) {
    const { country, postal_code, house_number, ...overrides } = address;

    this.waitForRequestsToSettle(this.profileRequests);

    const postcodeLookups = this.trackRequests("/postcode-lookup");
    this.fillFields({ country, postal_code, house_number })
      .markActivity(postcodeLookups)
      .waitForRequestsToSettle(postcodeLookups);

    ["street", "city", "state"].forEach((field) =>
      this.elements.addressField(field).should("not.have.value", ""),
    );
    this.fillFields(overrides).verifyFields(address);

    this.elements.proceedFromAddress().should("be.enabled");
    return this;
  }

  continueFromAddress() {
    this.elements
      .proceedFromAddress()
      .should("be.visible")
      .and("be.enabled")
      .click();
    return this;
  }

  selectPaymentMethod(method) {
    this.elements.paymentMethod().should("be.visible").select(method);
    return this;
  }

  confirmPayment() {
    this.elements.finishButton().should("be.visible").and("be.enabled").click();
    return this;
  }

  placeOrder() {
    this.elements.paymentSuccess().should("be.visible");

    cy.intercept({ method: "POST", pathname: "/invoices" }).as("createInvoice");
    this.elements.finishButton().should("be.visible").and("be.enabled").click();
    
    cy.wait("@createInvoice").its("response.statusCode").should("eq", 201);
    return this;
  }

  getPaymentSuccessMessage() {
    return this.elements
      .paymentSuccess()
      .should("be.visible")
      .invoke("text")
      .invoke("trim");
  }

  getOrderConfirmation() {
    return this.elements
      .orderConfirmation()
      .should("be.visible")
      .invoke("text");
  }

  startCheckout() {
    return this.proceedToCheckout().continueFromSignIn();
  }

  fillAddress(address) {
    return this.fillBillingAddress(address).continueFromAddress();
  }

  pay(method) {
    return this.selectPaymentMethod(method).confirmPayment();
  }

  getInvoiceNumber() {
    return this.getOrderConfirmation()
      .should("match", INVOICE_NUMBER)
      .then((text) => text.match(INVOICE_NUMBER)[0]);
  }
}

export default new CheckoutPage();
