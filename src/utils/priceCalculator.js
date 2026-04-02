export function calculateJewelryPrice({
  goldWeight,
  goldPurity,
  diamonds,
  goldRate,
  realDiamondRate,
  cvdDiamondRate,
  makingChargesPercent,
  taxPercent,
}) {
  const purityMap = { "24K": 1.0, "22K": 0.916, "18K": 0.75, "14K": 0.583 };
  const purityMultiplier = purityMap[goldPurity] || 1;

  const goldValue = goldWeight * goldRate * purityMultiplier;

  let diamondValue = 0;
  for (const diamond of diamonds) {
    const rate = diamond.source === "Real" ? realDiamondRate : cvdDiamondRate;
    diamondValue += diamond.caratWeight * rate;
  }

  const subtotal = goldValue + diamondValue;
  const makingCharges = (subtotal * makingChargesPercent) / 100;
  const taxAmount = ((subtotal + makingCharges) * taxPercent) / 100;
  const totalPrice = subtotal + makingCharges + taxAmount;

  return {
    goldValue: Math.round(goldValue),
    diamondValue: Math.round(diamondValue),
    makingCharges: Math.round(makingCharges),
    taxAmount: Math.round(taxAmount),
    totalPrice: Math.round(totalPrice),
  };
}

export const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});
