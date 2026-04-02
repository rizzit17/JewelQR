export default function GoldBorderCard({ children, className = "", onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      {...props}
      className={`section-shell border border-[rgba(201,168,76,0.3)] transition duration-300 hover:shadow-gold ${className}`}
    >
      {children}
    </div>
  );
}
