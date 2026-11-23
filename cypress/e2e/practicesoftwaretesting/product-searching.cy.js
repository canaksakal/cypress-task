import ProductSearchPage from "../../support/page_object/product-search.page";
import { searchExamples } from "../../fixtures/data/product-search.data";

describe("Feature: Product searching", () => {
  beforeEach(() => {
    ProductSearchPage.open();
  });

  searchExamples.forEach(({ product }) => {
    it(`User searches for a "${product}" by its exact name`, () => {
      ProductSearchPage.searchFor(product).waitForSearchResults(product);
      ProductSearchPage.getProductNames().should("not.be.empty").and("include", product);
      ProductSearchPage.getSearchCaption().should("contain", product);
    });
  });
});
