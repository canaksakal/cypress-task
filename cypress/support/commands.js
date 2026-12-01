import LoginPage from "./page_object/login.page";
import ProductPage from "./page_object/product.page";
import { openProductDetails } from "./helpers/products.helper";

Cypress.Commands.add("login", (credentials) => {
  const getCredentials = credentials
    ? cy.wrap(credentials, { log: false })
    : cy
        .env(["USER_EMAIL", "USER_PASSWORD"], { log: false })
        .then((env) => ({
          email: env.USER_EMAIL,
          password: env.USER_PASSWORD,
        }));

  getCredentials.then(({ email, password }) => {
    cy.session(
      ["login", email],
      () => {
        LoginPage.loginAs({ email, password });
      },
      {
        validate() {
          cy.visit("/account");
          LoginPage.waitForLoggedIn();
        },
      },
    );
  });
});

Cypress.Commands.add("addToCart", (productName, quantity = 1) => {
  openProductDetails(productName);
  ProductPage.addToCart(quantity);
});
