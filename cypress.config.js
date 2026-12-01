import { defineConfig } from "cypress";

// Load variables from .env into process.env (built into Node >= 20.12).
// The file is optional so that CI can provide the variables directly.
try {
  process.loadEnvFile();
} catch (error) {
  if (error.code !== "ENOENT") {
    throw error;
  }
}
if (!process.env.USER_EMAIL || !process.env.USER_PASSWORD) {
  throw new Error("Set USER_EMAIL and USER_PASSWORD in .env");
}

export default defineConfig({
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
  retries: { runMode: 2, openMode: 0 },
  defaultCommandTimeout: 8000,
});
