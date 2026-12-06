import type { Config } from "jest";
import nextJest from "next/jest.js";

// next/jest loads next.config.ts (incl. the styled-components SWC transform) and .env files,
// and mocks CSS, images and next/font.
const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testMatch: ["<rootDir>/src/**/__tests__/**/*.test.{ts,tsx}"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};

// Exported this way so next/jest can load the async Next.js config.
export default createJestConfig(config);
