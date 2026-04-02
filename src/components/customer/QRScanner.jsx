import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import toast from "react-hot-toast";
import GoldBorderCard from "../shared/GoldBorderCard";

export default function QRScanner({ onDetected }) {
  const scannerRef = useRef(null);
  const elementId = "jewelqr-reader";
  const [manualMode, setManualMode] = useState(false);
  const [sku, setSku] = useState("");

  useEffect(() => {
    const scanner = new Html5Qrcode(elementId);
    scannerRef.current = scanner;

    scanner
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decodedText) => {
          onDetected(decodedText);
          scanner.stop().catch(() => null);
        },
        () => null,
      )
      .catch(() => {
        toast.error("Camera unavailable. Use manual SKU entry.");
        setManualMode(true);
      });

    return () => {
      scannerRef.current?.stop?.().catch(() => null);
    };
  }, [onDetected]);

  return (
    <GoldBorderCard className="mx-auto max-w-3xl p-6 sm:p-8">
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="font-display text-4xl text-text sm:text-5xl">Scan Your Jewelry</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">
            Scan the QR code on your jewelry to see its composition and calculate its value.
          </p>
        </div>

        {!manualMode ? (
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-primary/70 p-4">
            <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-dashed border-accent/25" />
            <div className="pointer-events-none absolute left-6 top-6 h-10 w-10 border-l-2 border-t-2 border-accent" />
            <div className="pointer-events-none absolute right-6 top-6 h-10 w-10 border-r-2 border-t-2 border-accent" />
            <div className="pointer-events-none absolute bottom-6 left-6 h-10 w-10 border-b-2 border-l-2 border-accent" />
            <div className="pointer-events-none absolute bottom-6 right-6 h-10 w-10 border-b-2 border-r-2 border-accent" />
            <div id={elementId} className="min-h-[320px] overflow-hidden rounded-[1.5rem]" />
          </div>
        ) : (
          <div className="space-y-3">
            <input
              aria-label="Enter SKU manually"
              className="luxury-input"
              value={sku}
              onChange={(event) => setSku(event.target.value.toUpperCase())}
              placeholder="Enter SKU manually"
            />
            <button
              type="button"
              className="luxury-button w-full"
              onClick={() => onDetected(JSON.stringify({ sku }))}
            >
              Continue with SKU
            </button>
          </div>
        )}

        <div className="text-center">
          <button
            type="button"
            className="text-sm text-accent underline-offset-4 transition hover:underline"
            onClick={() => setManualMode((current) => !current)}
          >
            {manualMode ? "Use camera scanner" : "Enter SKU manually"}
          </button>
        </div>
      </div>
    </GoldBorderCard>
  );
}
