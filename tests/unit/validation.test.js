const { validateInspection } = require("../../src/validation");

describe("validateInspection", () => {
  test("accepts a valid PASS inspection", () => {
    const result = validateInspection({
      productId: "LNT-100",
      inspectorName: "Anita",
      result: "PASS",
      remarks: "Within tolerance"
    });
    expect(result.isValid).toBe(true);
    expect(result.data.result).toBe("PASS");
  });

  test("rejects a missing product ID", () => {
    const result = validateInspection({
      productId: "",
      inspectorName: "Anita",
      result: "PASS"
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Product ID is required.");
  });

  test("rejects a result other than PASS or FAIL", () => {
    const result = validateInspection({
      productId: "LNT-100",
      inspectorName: "Anita",
      result: "PENDING"
    });
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("Result must be PASS or FAIL.");
  });
});
