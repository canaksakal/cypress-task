import LanguagePage from "../../support/page_object/language.page";
import { ensureLanguage, expectNavMenuIn, expectFiltersIn } from "../../support/helpers/language.helper";
import { translations, languageExamples } from "../../fixtures/data/language.data";

describe("Feature: Language", () => {
  beforeEach(() => {
    LanguagePage.open();
  });

  languageExamples.forEach(({ defaultLanguage, targetLanguage }) => {
    it(`User switches website language to "${targetLanguage}"`, () => {
      ensureLanguage(translations[defaultLanguage].code);
      expectNavMenuIn(defaultLanguage);

      LanguagePage.header.changeLanguageTo(translations[targetLanguage].code);

      expectNavMenuIn(targetLanguage);
      expectFiltersIn(targetLanguage);
    });
  });
});
