import { motion } from "framer-motion";
import GoldBorderCard from "../shared/GoldBorderCard";

export default function CompositionCard({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
    >
      <GoldBorderCard className={`p-6 ${className}`}>{children}</GoldBorderCard>
    </motion.div>
  );
}
