export default {
  testEnvironment: 'jest-fixed-jsdom',

  testEnvironmentOptions: {
    url: 'http://localhost/'
  },

  extensionsToTreatAsEsm: ['.jsx'],

  testMatch: [
    '<rootDir>/tests/**/*.test.{js,jsx}'
  ],

  transform: {
    '^.+\\.[jt]sx?$': ['babel-jest', {
      babelrc: false,
      configFile: false,

      presets: [
        ['@babel/preset-env', {
          targets: { node: 'current' },
          modules: false
        }],

        ['@babel/preset-react', {
          runtime: 'automatic'
        }]
      ]
    }]
  },

  setupFilesAfterEnv: [
    '<rootDir>/tests/setup.js'
  ],

  moduleNameMapper: {
    '\\.css$': '<rootDir>/tests/styleMock.js'
  },

  coverageProvider: 'v8',

  collectCoverageFrom: [
    'src/**/*.{js,jsx}'
  ],

  coverageDirectory: 'coverage',

  coverageReporters: [
  'text',
  'text-summary',
  'html',
  'lcov'
],

coverageThreshold: {
  global: {
    statements: 90,
    branches: 90,
    functions: 90,
    lines: 90
  }
},

  clearMocks: true,
  restoreMocks: true
}