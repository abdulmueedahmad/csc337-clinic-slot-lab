const nextJest = require('next/jest');
const create = nextJest({dir:'./'});
module.exports = create({testEnvironment:'jsdom',setupFilesAfterEnv:['<rootDir>/jest.setup.ts'],testMatch:['<rootDir>/tests/**/*.test.ts','<rootDir>/tests/**/*.test.tsx'],moduleNameMapper:{'^@/(.*)$':'<rootDir>/$1'}});
