import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import GoldBorderCard from "../shared/GoldBorderCard";
import { calculateJewelryPrice } from "../../utils/priceCalculator";
import { validateRates } from "../../utils/validators";
import PriceBreakdownCard from "./PriceBreakdownCard";

export default function PriceCalculator({ item, rates, onRecalculate }) {
  const [inputs, setInputs] = useState({
    goldRate: rates?.goldRate || "",
    realDiamondRate: rates?.realDiamondRate || "",
    cvdDiamondRate: rates?.cvdDiamondRate || "",
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    setInputs({
      goldRate: rates?.goldRate || "",
      realDiamondRate: rates?.realDiamondRate || "",
      cvdDiamondRate: rates?.cvdDiamondRate || "",
    });
  }, [rates]);

  const handleCalculate = () => {
    const nextErrors = validateRates(inputs, item);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      toast.error("Please enter valid market rates.");
      return;
    }

    const breakdown = calculateJewelryPrice({
      goldWeight: item.goldWeight,
      goldPurity: item.goldPurity,
      diamonds: item.diamonds || [],
      goldRate: Number(inputs.goldRate),
      realDiamondRate: Number(inputs.realDiamondRate || 0),
      cvdDiamondRate: Number(inputs.cvdDiamondRate || 0),
      makingChargesPercent: Number(rates?.makingCharges || 0),
      taxPercent: Number(rates?.taxPercentage || 0),
    });

    setResult(breakdown);
    onRecalculate?.(breakdown);
  };

  return (
    <div className="space-y-6">
      <GoldBorderCard className="p-6">
        <h3 className="font-display text-2xl text-text">Calculate Price</h3>
        <p className="mt-2 text-sm text-muted">Enter today's market rates to calculate the price.</p>
        <div className="mt-6 grid gap-4">
          <div>
            <input
              aria-label="Gold Rate"
              type="number"
              className="luxury-input"
              placeholder={rates?.goldRate ? `Default ${rates.goldRate}` : "Gold Rate (₹/gram)"}
              value={inputs.goldRate}
              onChange={(event) => setInputs((current) => ({ ...current, goldRate: event.target.value }))}
            />
            {errors.goldRate ? <p className="mt-1 text-sm text-error">{errors.goldRate}</p> : null}
          </div>
          {item.diamonds?.some((diamond) => diamond.source === "Real") ? (
            <div>
              <input
                aria-label="Real Diamond Rate"
                type="number"
                className="luxury-input"
                placeholder={rates?.realDiamondRate ? `Default ${rates.realDiamondRate}` : "Real Diamond Rate (₹/carat)"}
                value={inputs.realDiamondRate}
                onChange={(event) =>
                  setInputs((current) => ({ ...current, realDiamondRate: event.target.value }))
                }
              />
              {errors.realDiamondRate ? <p className="mt-1 text-sm text-error">{errors.realDiamondRate}</p> : null}
            </div>
          ) : null}
          {item.diamonds?.some((diamond) => diamond.source === "CVD") ? (
            <div>
              <input
                aria-label="CVD Diamond Rate"
                type="number"
                className="luxury-input"
                placeholder={rates?.cvdDiamondRate ? `Default ${rates.cvdDiamondRate}` : "CVD Diamond Rate (₹/carat)"}
                value={inputs.cvdDiamondRate}
                onChange={(event) =>
                  setInputs((current) => ({ ...current, cvdDiamondRate: event.target.value }))
                }
              />
              {errors.cvdDiamondRate ? <p className="mt-1 text-sm text-error">{errors.cvdDiamondRate}</p> : null}
            </div>
          ) : null}
          <button type="button" className="luxury-button w-full" onClick={handleCalculate}>
            Calculate Price
          </button>
        </div>
      </GoldBorderCard>

      {result ? <PriceBreakdownCard result={result} rates={rates} onReset={() => { setResult(null); onRecalculate?.(null); }} /> : null}
    </div>
  );
}
