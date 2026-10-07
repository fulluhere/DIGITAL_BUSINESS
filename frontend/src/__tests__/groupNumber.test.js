import { groupNumber } from "../data/data";

describe("groupNumber", () => {
  it("adds thousands separators", () => {
    expect(groupNumber(42056)).toBe("42,056");
  });

  it("rounds to at most 2 decimals", () => {
    expect(groupNumber(52125.0349)).toBe("52,125.03");
    expect(groupNumber(74.00003)).toBe("74");
  });
});
