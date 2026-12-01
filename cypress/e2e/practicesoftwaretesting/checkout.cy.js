import CheckoutPage from "../../support/page_object/checkout.page";
import InvoicePage, {
  INVOICE_COLUMNS,
} from "../../support/page_object/invoices.page";
import { checkoutData } from "../../support/data/checkout.data";
const {
  product,
  quantity,
  billingAddressDefaults,
  paymentMethod,
  successMessage,
} = checkoutData;

describe("Feature: Checkout", () => {
  beforeEach(() => {
    cy.on("window:before:load", (win) =>
      win.localStorage.setItem("language", "en"),
    );

    cy.login();
    cy.addToCart(product, quantity);

    CheckoutPage.openCart().verifyCartItem(product, quantity);
  });

  it("User completes checkout with Cash on Delivery", () => {
    let cartTotal;
    CheckoutPage.getCartTotal().then((total) => {
      cartTotal = total;
    });

    CheckoutPage.startCheckout();
    CheckoutPage.fillAddress(billingAddressDefaults);
    CheckoutPage.pay(paymentMethod);
    CheckoutPage.getPaymentSuccessMessage().should("eq", successMessage);

    CheckoutPage.submitOrder();
    CheckoutPage.getInvoiceNumber().then((invoiceNumber) => {
      InvoicePage.waitForInvoice(invoiceNumber).verifyInvoice(invoiceNumber, {
        [INVOICE_COLUMNS.address]: billingAddressDefaults.street,
        [INVOICE_COLUMNS.total]: cartTotal,
      });
    });
  });
});
