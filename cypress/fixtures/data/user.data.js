export const validCredentials = [
  {
    scenario: "registered customer",
    email: cy.env("USER_EMAIL"),
    password: cy.env("USER_PASSWORD"),
  },
];
