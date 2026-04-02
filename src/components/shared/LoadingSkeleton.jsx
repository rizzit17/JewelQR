export default function LoadingSkeleton({ className = "h-24 w-full" }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-border bg-card/70 ${className}`}
      aria-hidden="true"
    >
      <div className="h-full w-full animate-shimmer bg-[linear-gradient(110deg,rgba(22,33,62,0.8),rgba(201,168,76,0.18),rgba(22,33,62,0.8))] bg-[length:200%_100%]" />
    </div>
  );
}
