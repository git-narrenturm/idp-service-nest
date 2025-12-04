export default {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: './',
  modulePaths: ['<rootDir>/src'],
  moduleNameMapper: {
    '^@entities/(.*)$': '<rootDir>/src/database/entities/$1',
    '^@scopes/(.*)$': '<rootDir>/src/modules/scopes/$1',
    '^@roles/(.*)$': '<rootDir>/src/modules/roles/$1',
  },
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
  testRegex: 'src/test/.*\\.test\\.ts$',
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  collectCoverage: true,
  collectCoverageFrom: ['src/**/*.(t|j)s', '!src/main.ts'],
  coverageDirectory: 'coverage',
};


// "@config/*": ["./src/config/*"],
//       "@entities/*": ["./src/database/entities/*"],
//       "@database/*": ["./src/database/*"],
//       "@controllers/*": ["./src/controllers/*"],
//       "@auth/*": ["./src/modules/auth/*"],
//       "@oauth-clients/*": ["src/modules/oauth-clients/*"],
//       "@roles/*": ["./src/modules/roles"],
//       "@scopes/*": ["./src/modules/scopes"],
//       "@tokens/*": ["./src/modules/tokens/*"],
//       "@users/*": ["./src/modules/users/*"],
//       "@shared/*": ["./src/shared/*"],
//       "@swagger/*": ["./src/swagger"],