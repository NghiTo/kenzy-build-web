import { plural } from "../plural";

describe("plural", () => {
  it("picks the singular for 1 and the plural otherwise", () => {
    expect(plural(1, "wolf", "wolves")).toBe("1 wolf");
    expect(plural(0, "wolf", "wolves")).toBe("0 wolves");
    expect(plural(3, "wolf", "wolves")).toBe("3 wolves");
  });
});
