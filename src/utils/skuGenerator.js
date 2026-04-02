export function generateSKU(totalItemCount) {
  const year = new Date().getFullYear();
  const padded = String(totalItemCount + 1).padStart(5, "0");
  return `JQ-${year}-${padded}`;
}
