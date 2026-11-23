import { defineConfig } from "cypress";

// Load variables from .env into process.env (built into Node >= 20.12).
// The file is optional so that CI can provide the variables directly.
try {
  process.loadEnvFile();
} catch {
  // no .env file - rely on variables already set in the environment
}

export default defineConfig({
  // Secrets are read in tests with cy.env([...]) - Cypress.env() was removed in Cypress 16
  env: {
    USER_EMAIL: process.env.USER_EMAIL,
    USER_PASSWORD: process.env.USER_PASSWORD,
    API_URL: process.env.API_URL || "https://api.practicesoftwaretesting.com",
  },
  e2e: {
    baseUrl: "https://practicesoftwaretesting.com",
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
