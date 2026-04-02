import { motion } from "framer-motion";
import { currencyFormatter } from "../../utils/priceCalculator";
import GoldBorderCard from "../shared/GoldBorderCard";

function AnimatedValue({ value, prefix = "" }) {
  return (
    <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-3xl font-semibold text-text">
      {prefix}
      {value}
    </motion.p>
  );
}

export default function DashboardStats({ stats }) {
  const cards = [
    { label: "Total Items", value: stats.totalItems ?? 0 },
    { label: "Categories", value: stats.categories ?? 0 },
    { label: "Gold Rate Today", value: stats.goldRate ? currencyFormatter.format(stats.goldRate) : "N/A" },
    { label: "Last Updated", value: stats.lastUpdated || "Not set" },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      {cards.map((card, index) => (
        <motion.div key={card.label} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
          <GoldBorderCard className="border-l-4 border-l-accent p-5">
            <p className="text-sm text-muted">{card.label}</p>
            <AnimatedValue value={card.value} />
          </GoldBorderCard>
        </motion.div>
      ))}
    </div>
  );
}
