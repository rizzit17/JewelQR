import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import { createJewelryItem, getInventoryCount } from "../../firebase/firestore";
import { generateSKU } from "../../utils/skuGenerator";
import { validateItem } from "../../utils/validators";
import GoldBorderCard from "../shared/GoldBorderCard";

const categories = ["Gold Ring", "Gold Necklace", "Gold Bangle", "Gold Earrings", "Gold Bracelet", "Gold Chain", "Gold Pendant", "Other"];
const purityOptions = ["24K", "22K", "18K", "14K"];
const diamondTypes = ["Moti", "Pear", "Marquise", "Round"];

const emptyDiamond = { type: "Moti", source: "Real", caratWeight: "" };
const initialForm = { category: "", goldPurity: "22K", goldWeight: "", hasDiamond: false, diamonds: [] };

export default function ItemCreationForm({ userId, onCreated }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const previewText = useMemo(() => `${form.category || "Jewelry"} • ${form.goldPurity} • ${form.goldWeight || 0}g`, [form.category, form.goldPurity, form.goldWeight]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const updateDiamond = (index, field, value) => {
    setForm((current) => ({
      ...current,
      diamonds: current.diamonds.map((diamond, diamondIndex) => diamondIndex === index ? { ...diamond, [field]: value } : diamond),
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateItem(form);
    setErrors(validation);

    const weight = Number(form.goldWeight);
    if (weight > 500) {
      toast("Gold weight is above 500 grams.", { icon: "⚠️" });
    }

    if (Object.keys(validation).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    try {
      setSubmitting(true);
      const count = await getInventoryCount();
      const sku = generateSKU(count);
      const diamonds = form.hasDiamond ? form.diamonds.map((diamond) => ({ type: diamond.type, source: diamond.source, caratWeight: Number(diamond.caratWeight) })) : [];
      const qrData = JSON.stringify({
        sku,
        cat: form.category,
        purity: form.goldPurity,
        wt: Number(form.goldWeight),
        diamonds: diamonds.map((diamond) => ({ type: diamond.type, src: diamond.source, ct: diamond.caratWeight })),
      });

      const payload = { sku, category: form.category, goldPurity: form.goldPurity, goldWeight: Number(form.goldWeight), hasDiamond: form.hasDiamond, diamonds, createdBy: userId, qrData };
      await createJewelryItem(payload);
      onCreated(payload, resetForm);
      toast.success(`Item saved with SKU ${sku}`);
    } catch (error) {
      toast.error(error.message || "Unable to save item.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <GoldBorderCard className="p-6 sm:p-8">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">Staff Panel</p>
        <h2 className="font-display text-3xl text-text">Create Jewelry Item</h2>
        <p className="text-sm text-muted">{previewText}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        <section className="space-y-4">
          <h3 className="font-medium text-text">Section 1 — Basic Info</h3>
          <div>
            <label className="mb-2 block text-sm font-medium text-text">Category</label>
            <select aria-label="Category" className="luxury-input" value={form.category} onChange={(event) => updateField("category", event.target.value)}>
              <option value="">Select category</option>
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
            {errors.category ? <p className="mt-1 text-sm text-error">{errors.category}</p> : null}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-text">Gold Purity</label>
            <div className="flex flex-wrap gap-3">
              {purityOptions.map((purity) => (
                <button key={purity} type="button" aria-label={`Gold purity ${purity}`} onClick={() => updateField("goldPurity", purity)} className={`min-h-11 rounded-full px-4 text-sm transition ${form.goldPurity === purity ? "bg-gold-gradient font-semibold text-primary" : "border border-border bg-primary/60 text-muted"}`}>
                  {purity}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-text">Gold Weight (grams)</label>
            <input aria-label="Gold Weight" type="number" step="0.01" className="luxury-input" value={form.goldWeight} onChange={(event) => updateField("goldWeight", event.target.value)} />
            {errors.goldWeight ? <p className="mt-1 text-sm text-error">{errors.goldWeight}</p> : null}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-medium text-text">Section 2 — Diamond Details</h3>
            <label className="flex items-center gap-3 text-sm text-text">
              <span>Does this item have diamonds?</span>
              <button type="button" aria-label="Toggle diamonds" onClick={() => setForm((current) => ({ ...current, hasDiamond: !current.hasDiamond, diamonds: !current.hasDiamond ? [{ ...emptyDiamond }] : [] }))} className={`relative h-7 w-12 rounded-full transition ${form.hasDiamond ? "bg-accent" : "bg-primary"}`}>
                <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${form.hasDiamond ? "left-6" : "left-1"}`} />
              </button>
            </label>
          </div>

          {form.hasDiamond ? (
            <div className="space-y-4">
              {form.diamonds.map((diamond, index) => (
                <div key={`${index}-${diamond.type}`} className="rounded-3xl border border-border bg-primary/40 p-4">
                  <div className="grid gap-4 lg:grid-cols-3">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-text">Diamond Type</label>
                      <select aria-label={`Diamond Type ${index + 1}`} className="luxury-input" value={diamond.type} onChange={(event) => updateDiamond(index, "type", event.target.value)}>
                        {diamondTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                      </select>
                      {errors[`diamondType-${index}`] ? <p className="mt-1 text-sm text-error">{errors[`diamondType-${index}`]}</p> : null}
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-text">Classification</label>
                      <div className="flex gap-3">
                        {["Real", "CVD"].map((source) => (
                          <button key={source} type="button" aria-label={`${source} diamond`} onClick={() => updateDiamond(index, "source", source)} className={`min-h-11 flex-1 rounded-full px-4 text-sm transition ${diamond.source === source ? source === "Real" ? "bg-gold-gradient font-semibold text-primary" : "bg-sky-500 font-semibold text-white" : "border border-border bg-primary/60 text-muted"}`}>
                            {source}
                          </button>
                        ))}
                      </div>
                      {errors[`diamondSource-${index}`] ? <p className="mt-1 text-sm text-error">{errors[`diamondSource-${index}`]}</p> : null}
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-text">Carat Weight</label>
                      <input aria-label={`Carat Weight ${index + 1}`} type="number" step="0.01" className="luxury-input" value={diamond.caratWeight} onChange={(event) => updateDiamond(index, "caratWeight", event.target.value)} />
                      {errors[`diamondCarat-${index}`] ? <p className="mt-1 text-sm text-error">{errors[`diamondCarat-${index}`]}</p> : null}
                    </div>
                  </div>
                  <button type="button" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border px-4 text-sm" onClick={() => setForm((current) => ({ ...current, diamonds: current.diamonds.filter((_, diamondIndex) => diamondIndex !== index) }))}>
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              ))}
              {errors.diamonds ? <p className="text-sm text-error">{errors.diamonds}</p> : null}
              <button type="button" className="min-h-11 rounded-2xl border border-border px-4 text-sm" onClick={() => setForm((current) => ({ ...current, diamonds: [...current.diamonds, { ...emptyDiamond }] }))}>
                <Plus size={16} className="mr-2 inline" />
                Add Another Diamond
              </button>
            </div>
          ) : (
            <p className="rounded-2xl border border-border bg-primary/40 p-4 text-sm text-muted">No diamonds added for this item.</p>
          )}
        </section>

        <section>
          <h3 className="mb-4 font-medium text-text">Section 3 — Actions</h3>
          <button type="submit" disabled={submitting} className="luxury-button w-full">{submitting ? "Saving..." : "Generate QR & Save Item"}</button>
        </section>
      </form>
    </GoldBorderCard>
  );
}
