const { defineConfig } = require("cypress");
const criarBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://coffee-cart.app",
    specPattern: "cypress/e2e/features/**/*.feature",
    supportFile: false,
    
    slowTestThreshold: 10000,
    defaultCommandTimeout: 8000,
    
    async setupNodeEvents(on, configuracao) {
      await addCucumberPreprocessorPlugin(on, configuracao);

      on(
        "file:preprocessor",
        criarBundler({
          plugins: [createEsbuildPlugin(configuracao)],
        })
      );

      return configuracao;
    },
  },
});
