import LoginPage from "../../support/page_object/login.page";
import ProductPage from "../../support/page_object/product.page";
import CartPage from "../../support/page_object/cart.page";
import CheckoutPage from "../../support/page_object/checkout.page";
import InvoicePage from "../../support/page_object/invoices.page";
import { openProductDetails } from "../../support/helpers/products.helper";
import { checkoutData } from "../../fixtures/data/checkout.data";
// import { validCredentials } from "../../fixtures/data/user.data";

const { product, quantity, billingAddressDefaults, paymentMethod, successMessage } = checkoutData;

describe("Feature: Checkout", () => {
  beforeEach(() => {
    cy.on("window:before:load", (win) => win.localStorage.setItem("language", "en"));

    cy.env(["USER_EMAIL", "USER_PASSWORD"], { log: false }).then((env) => {
      LoginPage.loginAs({ email: env.USER_EMAIL, password: env.USER_PASSWORD });
    });

    openProductDetails(product);
    ProductPage.addToCart(quantity);

    CartPage.open().verifyItem(product, quantity);
  });

  it("User completes checkout with Cash on Delivery", () => {
    CheckoutPage.startCheckout();
    CheckoutPage.fillAddress(billingAddressDefaults);
    CheckoutPage.pay(paymentMethod);
    CheckoutPage.getPaymentSuccessMessage().should("eq", successMessage);

    CheckoutPage.placeOrder();
    CheckoutPage.getInvoiceNumber().then((invoiceNumber) => {
      expect(invoiceNumber, "Invoice number should be shown").to.exist;

      InvoicePage.waitForInvoice(invoiceNumber);
    });
  });
});
