import { defineConfig } from 'cypress'
import registerCodeCoverageTasks from '@cypress/code-coverage/task'

export default defineConfig({
  video: false,

  viewportWidth: 1280,
  viewportHeight: 800,

  expose: {
    codeCoverage: {
      checkCoverage: true
    }
  },

  e2e: {
    baseUrl: 'http://localhost:5173',

    specPattern: 'cypress/e2e/**/*.cy.js',

    supportFile: 'cypress/support/e2e.js',

    setupNodeEvents(on, config) {
      registerCodeCoverageTasks(on, config)

      return config
    }
  }
})