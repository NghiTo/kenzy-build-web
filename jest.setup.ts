import "@testing-library/jest-dom";

// jsdom does not implement scrolling.
Element.prototype.scrollIntoView = jest.fn();

afterEach(() => {
  jest.clearAllMocks();
});
