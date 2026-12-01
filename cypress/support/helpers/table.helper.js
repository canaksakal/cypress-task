const cleanText = (text) => text.replace(/\s+/g, " ").trim();

export const getTableData = (tableSelector = "table") =>
  cy.get(tableSelector).then(($table) => {
    const headers = $table
      .find("thead th")
      .toArray()
      .map((th, index) => cleanText(th.innerText) || `column${index}`);

    return $table
      .find("tbody tr")
      .toArray()
      .map((tr) => {
        const cells = Cypress.$(tr)
          .find("td")
          .toArray()
          .map((td) => cleanText(td.innerText));

        return Object.fromEntries(
          headers.map((header, index) => [header, cells[index]]),
        );
      });
  });

export const findRowBy = (rows, column, value) =>
  rows.find((row) => row[column] === value);
