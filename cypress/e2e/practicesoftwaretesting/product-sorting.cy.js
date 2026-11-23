import ProductSortingPage from "../../support/page_object/product-sorting.page";
import { sortingTypes, sortingExamples } from "../../fixtures/data/sorting.data";

describe("Feature: Product sorting", () => {
  beforeEach(() => {
    ProductSortingPage.open();
  });

  sortingExamples.forEach(({ sortingType }) => {
    it(`User sorts products by "${sortingType}"`, () => {
      const config = sortingTypes[sortingType];
      ProductSortingPage.selectSortingOption(config.value);
      ProductSortingPage.elements.sortingSelect().should("have.value", config.value);
      ProductSortingPage.waitForSorted(config, sortingType);
    });
  });
});
