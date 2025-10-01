export default {
  //testEnvironment: 'jsdom',
  testEnvironment: "jest-environment-jsdom",
  transform: {
    '^.+\\.jsx?$': 'babel-jest'
  },
  moduleFileExtensions: ['js','jsx','json','node'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
}
