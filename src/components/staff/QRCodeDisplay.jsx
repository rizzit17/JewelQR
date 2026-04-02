import { motion } from "framer-motion";
import { QRCodeCanvas } from "qrcode.react";
import { Download, PlusCircle } from "lucide-react";
import GoldBorderCard from "../shared/GoldBorderCard";

function downloadCanvas(id, fileName) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = fileName;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function QRCodeDisplay({ item, onReset }) {
  if (!item) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <GoldBorderCard className="sticky top-24 p-6">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">QR Preview</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-gold-gradient px-4 py-2 font-mono text-xs font-semibold text-primary">{item.sku}</span>
          <span className="rounded-full border border-border px-4 py-2 text-xs text-muted">{item.category}</span>
        </div>
        <p className="mt-4 text-sm text-muted">{item.goldPurity} • {item.goldWeight}g • {item.diamonds?.length || 0} diamond entries</p>
        <div className="mt-6 flex justify-center rounded-[2rem] bg-white p-5">
          <QRCodeCanvas id="staff-qr-preview" value={item.qrData} size={250} includeMargin />
        </div>
        <div className="mt-6 flex flex-col gap-3">
          <button type="button" className="luxury-button gap-2" onClick={() => downloadCanvas("staff-qr-preview", `${item.sku}.png`)}>
            <Download size={16} />
            Download QR PNG
          </button>
          <button type="button" className="min-h-11 rounded-2xl border border-border px-4 text-sm" onClick={onReset}>
            <PlusCircle size={16} className="mr-2 inline" />
            Create New Item
          </button>
        </div>
      </GoldBorderCard>
    </motion.div>
  );
}
