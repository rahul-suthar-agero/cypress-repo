import { allureCypress } from "allure-cypress/reporter";

export default {
  reporter: "cypress-multi-reporters",
  reporterOptions: {
    reporterEnabled: "spec, mocha-junit-reporter",
    mochaJunitReporterReporterOptions: {
      mochaFile: "cypress/results/junit-[hash].xml",
    },
  },
  e2e: {
    specPattern: "cypress/e2e/**/*todo*.cy.js",
    setupNodeEvents(on, config) {
      allureCypress(on, config, {
        resultsDir: "allure-results",
      });
      return config;
    },
  },
};