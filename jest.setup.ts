import "@testing-library/jest-dom";

global.fetch = jest.fn();

process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY = "test-api-key";
