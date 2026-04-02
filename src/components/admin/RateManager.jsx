import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { updateRates } from "../../firebase/firestore";
import { calculateJewelryPrice, currencyFormatter } from "../../utils/priceCalculator";
import GoldBorderCard from "../shared/GoldBorderCard";

const sampleItem = {
  goldWeight: 5,
  goldPurity: "22K",
  diamonds: [{ source: "Real", caratWeight: 0.4 }],
};

export default function RateManager({ rates, userId }) {
  const [form, setForm] = useState({
    goldRate: "",
    realDiamondRate: "",
    cvdDiamondRate: "",
    makingCharges: "",
    taxPercentage: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (rates) {
      setForm({
        goldRate: rates.goldRate ?? "",
        realDiamondRate: rates.realDiamondRate ?? "",
        cvdDiamondRate: rates.cvdDiamondRate ?? "",
        makingCharges: rates.makingCharges ?? "",
        taxPercentage: rates.taxPercentage ?? "",
      });
    }
  }, [rates]);

  const preview = useMemo(
    () =>
      calculateJewelryPrice({
        ...sampleItem,
        goldRate: Number(form.goldRate || 0),
        realDiamondRate: Number(form.realDiamondRate || 0),
        cvdDiamondRate: Number(form.cvdDiamondRate || 0),
        makingChargesPercent: Number(form.makingCharges || 0),
        taxPercent: Number(form.taxPercentage || 0),
      }),
    [form],
  );

  const handleChange = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      await updateRates({ goldRate: Number(form.goldRate), realDiamondRate: Number(form.realDiamondRate), cvdDiamondRate: Number(form.cvdDiamondRate), makingCharges: Number(form.makingCharges), taxPercentage: Number(form.taxPercentage) }, userId);
      toast.success("Rates updated successfully ✓");
    } catch (error) {
      toast.error(error.message || "Unable to update rates.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <GoldBorderCard className="p-6 sm:p-8">
        <h2 className="font-display text-3xl text-text">Rate Management</h2>
        <p className="mt-2 text-sm text-muted">Update live pricing inputs used across staff and customer flows.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {[
            ["goldRate", "Gold Rate (₹ / gram)"],
            ["realDiamondRate", "Real Diamond Rate (₹ / carat)"],
            ["cvdDiamondRate", "CVD Diamond Rate (₹ / carat)"],
          ].map(([field, label]) => (
            <div key={field}>
              <label className="mb-2 block text-sm font-medium text-text">{label}</label>
              <input aria-label={label} type="number" className="luxury-input" value={form[field]} onChange={(event) => handleChange(field, event.target.value)} />
            </div>
          ))}

          {[
            ["makingCharges", "Making Charges (%)", 0, 30],
            ["taxPercentage", "Tax (%)", 0, 20],
          ].map(([field, label, min, max]) => (
            <div key={field}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="text-sm font-medium text-text">{label}</label>
                <input aria-label={label} type="number" min={min} max={max} className="h-11 w-24 rounded-2xl border border-border bg-primary/60 px-3 text-right text-sm text-text focus:border-accent focus:ring-2 focus:ring-accent/40" value={form[field]} onChange={(event) => handleChange(field, event.target.value)} />
              </div>
              <input aria-label={`${label} Slider`} type="range" min={min} max={max} value={form[field]} onChange={(event) => handleChange(field, event.target.value)} className="w-full accent-[#c9a84c]" />
            </div>
          ))}

          <button type="submit" disabled={saving} className="luxury-button w-full">
            {saving ? "Saving..." : "Save Rates"}
          </button>
        </form>
      </GoldBorderCard>

      <GoldBorderCard className="p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">Live Preview</p>
        <h3 className="mt-3 font-display text-2xl text-text">22K Gold Ring, 5g, Round Real Diamond 0.4ct</h3>
        <div className="mt-6 space-y-4 font-mono text-sm text-text">
          <div className="flex items-center justify-between"><span>Gold Value</span><span>{currencyFormatter.format(preview.goldValue)}</span></div>
          <div className="flex items-center justify-between"><span>Diamond Value</span><span>{currencyFormatter.format(preview.diamondValue)}</span></div>
          <div className="flex items-center justify-between"><span>Making Charges</span><span>{currencyFormatter.format(preview.makingCharges)}</span></div>
          <div className="flex items-center justify-between"><span>Tax</span><span>{currencyFormatter.format(preview.taxAmount)}</span></div>
          <div className="gold-divider" />
          <div className="flex items-center justify-between text-lg font-semibold"><span>Total</span><span>{currencyFormatter.format(preview.totalPrice)}</span></div>
        </div>
      </GoldBorderCard>
    </div>
  );
}
