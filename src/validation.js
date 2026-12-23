function validateInspection(input) {
  const errors = [];

  const productId = String(input.productId || "").trim();
  const inspectorName = String(input.inspectorName || "").trim();
  const result = String(input.result || "").trim().toUpperCase();
  const remarks = String(input.remarks || "").trim();

  if (!productId) errors.push("Product ID is required.");
  if (!inspectorName) errors.push("Inspector name is required.");
  if (!["PASS", "FAIL"].includes(result)) {
    errors.push("Result must be PASS or FAIL.");
  }
  if (productId.length > 40) errors.push("Product ID must be 40 characters or fewer.");
  if (inspectorName.length > 80) errors.push("Inspector name must be 80 characters or fewer.");
  if (remarks.length > 300) errors.push("Remarks must be 300 characters or fewer.");

  return {
    isValid: errors.length === 0,
    errors,
    data: { productId, inspectorName, result, remarks }
  };
}

module.exports = { validateInspection };
