import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import CompositionCard from "../../components/customer/CompositionCard";
import PriceCalculator from "../../components/customer/PriceCalculator";
import QRScanner from "../../components/customer/QRScanner";
import LoadingSkeleton from "../../components/shared/LoadingSkeleton";
import PageTransition from "../../components/shared/PageTransition";
import { findItemBySku, getRates } from "../../firebase/firestore";

function normalizeScannedValue(rawValue) {
  try {
    const parsed = JSON.parse(rawValue);
    return parsed.sku || rawValue;
  } catch {
    return rawValue;
  }
}

export default function ScanPage() {
  const { sku: routeSku } = useParams();
  const [step, setStep] = useState(routeSku ? 2 : 1);
  const [item, setItem] = useState(null);
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(Boolean(routeSku));

  const loadItem = useCallback(async (incomingSku) => {
    try {
      setLoading(true);
      const cleanSku = normalizeScannedValue(incomingSku);
      const foundItem = await findItemBySku(cleanSku);
      const currentRates = await getRates();

      if (!foundItem) {
        toast.error("Item not found for this SKU.");
        setStep(1);
        return;
      }

      setItem(foundItem);
      setRates(currentRates);
      setStep(2);
    } catch (error) {
      toast.error(error.message || "Unable to fetch item details.");
      setStep(1);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (routeSku) {
      loadItem(routeSku);
    }
  }, [loadItem, routeSku]);

  return (
    <PageTransition className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {step === 1 ? <QRScanner onDetected={loadItem} /> : null}
        {loading ? <LoadingSkeleton className="mx-auto mt-8 h-[420px] max-w-4xl" /> : null}

        {step >= 2 && item && !loading ? (
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <CompositionCard delay={0}>
                <p className="text-xs uppercase tracking-[0.3em] text-accent">Basic Info</p>
                <h2 className="mt-4 font-display text-4xl text-text">{item.category}</h2>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-border px-4 py-2 font-mono text-xs text-muted">{item.sku}</span>
                  <span className="rounded-full bg-gold-gradient px-4 py-2 text-xs font-semibold text-primary">{item.goldPurity}</span>
                </div>
                <p className="mt-6 text-sm text-muted">Gold weight</p>
                <p className="mt-1 text-2xl font-semibold text-text">{item.goldWeight} grams</p>
              </CompositionCard>

              {item.hasDiamond ? (
                <CompositionCard delay={0.1}>
                  <p className="text-xs uppercase tracking-[0.3em] text-accent">Diamond Details</p>
                  <div className="mt-5 space-y-4">
                    {item.diamonds.map((diamond, index) => (
                      <div key={`${diamond.type}-${index}`} className="rounded-2xl border border-border bg-primary/50 p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-medium text-text">{diamond.type}</p>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${diamond.source === "Real" ? "bg-gold-gradient text-primary" : "bg-sky-500/20 text-sky-300"}`}>
                            {diamond.source}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-muted">{diamond.caratWeight} carats</p>
                      </div>
                    ))}
                  </div>
                </CompositionCard>
              ) : null}

              <CompositionCard delay={0.2}>
                <PriceCalculator item={item} rates={rates} />
              </CompositionCard>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button type="button" className="min-h-11 rounded-2xl border border-border px-5 text-sm" onClick={() => setStep(2)}>Recalculate with different rates</button>
              <button type="button" className="luxury-button" onClick={() => { setStep(1); setItem(null); }}>Scan Another Item</button>
            </div>
          </div>
        ) : null}
      </div>
    </PageTransition>
  );
}
