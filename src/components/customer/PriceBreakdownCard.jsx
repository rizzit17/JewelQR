import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import GoldBorderCard from "../shared/GoldBorderCard";
import { currencyFormatter } from "../../utils/priceCalculator";

function AnimatedAmount({ value }) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 20 });
  const [display, setDisplay] = useState(currencyFormatter.format(0));

  useEffect(() => {
    motionValue.set(value || 0);
  }, [motionValue, value]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (current) => {
      setDisplay(currencyFormatter.format(Math.round(current)));
    });

    return unsubscribe;
  }, [spring]);

  return <motion.span>{display}</motion.span>;
}

export default function PriceBreakdownCard({ result, rates, onReset }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
      <GoldBorderCard className="p-6">
        <div className="space-y-4 font-mono text-sm text-text">
          <p className="text-center font-display text-2xl tracking-[0.3em] text-accent">PRICE BREAKDOWN</p>
          <div className="gold-divider" />
          <div className="flex items-center justify-between gap-4">
            <span>Gold Value</span>
            <span>{currencyFormatter.format(result.goldValue)}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Diamond Value</span>
            <span>{currencyFormatter.format(result.diamondValue)}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Making Charges ({rates?.makingCharges || 0}%)</span>
            <span>{currencyFormatter.format(result.makingCharges)}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span>Tax ({rates?.taxPercentage || 0}%)</span>
            <span>{currencyFormatter.format(result.taxAmount)}</span>
          </div>
          <div className="gold-divider" />
          <div className="flex items-center justify-between gap-4 text-lg font-semibold">
            <span>TOTAL PRICE</span>
            <AnimatedAmount value={result.totalPrice} />
          </div>
          <div className="gold-divider" />
          <button type="button" className="min-h-11 w-full rounded-2xl border border-border px-4 text-sm text-text" onClick={onReset}>
            Recalculate with different rates
          </button>
        </div>
      </GoldBorderCard>
    </motion.div>
  );
}
