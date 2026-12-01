import ProductSearchPage from "../../support/page_object/product-search.page";
import {
  searchExamples,
  noResultsExamples,
} from "../../support/data/product-search.data";

describe("Feature: Product searching", () => {
  beforeEach(() => {
    ProductSearchPage.open();
  });

  searchExamples.forEach(({ description, product }) => {
    it(`User searches for "${product}" by ${description}`, () => {
      ProductSearchPage.searchFor(product).waitForSearchResults(product);

      ProductSearchPage.elements.productNames().should(($els) => {
        expect($els, "search results").to.have.length.greaterThan(0);
        $els.each((_, el) => {
          expect(el.textContent.toLowerCase()).to.contain(
            product.toLowerCase(),
          );
        });
      });

      ProductSearchPage.getSearchCaption().should("contain", product);
    });
  });

  noResultsExamples.forEach(({ description, product }) => {
    it(`User searches for a ${description} "${product}" and sees no results`, () => {
      ProductSearchPage.searchFor(product).waitForSearchResults(product);

      ProductSearchPage.elements.noResults().should("be.visible");
      ProductSearchPage.elements.productNames().should("not.exist");
    });
  });
});
