import ProductPage from "../page_object/product.page";

export const getProductIdByName = (productName) =>
  cy
    .env(["API_URL"])
    .then(({ API_URL }) =>
      cy.request({
        url: `${API_URL}/products/search`,
        qs: { q: productName },
        headers: { Accept: "application/json" },
      }),
    )
    .then(({ body }) => {
      const product = body.data.find(({ name }) => name === productName);
      expect(product, `Product "${productName}" found via API`).to.exist;
      return product.id;
    });

export const openProductDetails = (productName) =>
  getProductIdByName(productName).then((productId) => {
    ProductPage.openById(productId);
  });
