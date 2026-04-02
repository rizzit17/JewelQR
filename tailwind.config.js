/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        accent: "var(--color-accent-gold)",
        "accent-light": "var(--color-accent-light-gold)",
        surface: "var(--color-surface)",
        card: "var(--color-card)",
        text: "var(--color-text-primary)",
        muted: "var(--color-text-muted)",
        success: "var(--color-success)",
        error: "var(--color-error)",
        border: "var(--color-border)",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        sans: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        gold: "0 0 20px rgba(201, 168, 76, 0.3)",
        soft: "0 10px 40px rgba(0, 0, 0, 0.25)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #c9a84c, #f0d060)",
        "diamond-pattern":
          "radial-gradient(circle at 25% 25%, rgba(201,168,76,0.08) 0, rgba(201,168,76,0.08) 2px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(240,208,96,0.05) 0, rgba(240,208,96,0.05) 2px, transparent 2px)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
