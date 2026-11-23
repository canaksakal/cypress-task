import LanguagePage from "../page_object/language.page";
import { translations } from "../../fixtures/data/language.data";

export const ensureLanguage = (code) =>
  LanguagePage.header.getCurrentLanguageCode().then((currentCode) => {
    if (currentCode !== code) {
      LanguagePage.header.changeLanguageTo(code);
    }
  });

export const expectNavMenuIn = (languageName) => {
  const expected = translations[languageName].navMenu;
  Object.entries(expected).forEach(([item, text]) => {
    LanguagePage.header.elements.navLinks[item]().should(($link) => {
      expect(
        $link.text().trim(),
        `"${item}" nav item should be displayed in ${languageName}`,
      ).to.eq(text);
    });
  });
};

export const expectFiltersIn = (languageName) => {
  const expected = translations[languageName].filters;
  LanguagePage.getFilterHeadings().should((headings) => {
    expect(
      headings,
      `Filters should be shown in ${languageName}`,
    ).to.include.members(expected);
  });
};
