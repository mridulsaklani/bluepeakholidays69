/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem" },
    extend: {
      colors: {
        // Primary Royal Cobalt & Sky Blue matched to "Blue Peak" wordmark & emblem
        azure: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E40AF",
          800: "#1E3A8A",
          900: "#0F2357",
          DEFAULT: "#1D4ED8",
        },
        // Warm Sunlit Mountain Gold matched to "HOLIDAYS" wordmark & rising sun
        gold: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
          DEFAULT: "#F59E0B",
        },
        // Crisp cool white & soft ice-sky surfaces
        mist: {
          50: "#FFFFFF",
          100: "#F8FAFC",
          200: "#EFF6FF",
          300: "#DBEAFE",
        },
        // Crisp modern slate typography
        ink: {
          DEFAULT: "#0F172A",
          muted: "#475569",
          light: "#64748B",
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      maxWidth: { "8xl": "86rem" },
      boxShadow: {
        card: "0 4px 24px -8px rgba(15,23,42,0.08), 0 1px 3px rgba(15,23,42,0.04)",
        lift: "0 20px 50px -15px rgba(15,35,87,0.18)",
        soft: "0 12px 32px -12px rgba(15,35,87,0.12)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        scaleIn: {
          "0%": { opacity: 0, transform: "scale(0.96)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.06)" },
        },
        growLine: { "0%": { width: 0 }, "100%": { width: "100%" } },
      },
      animation: {
        fadeUp: "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
        fadeIn: "fadeIn 0.3s ease both",
        scaleIn: "scaleIn 0.25s cubic-bezier(0.16,1,0.3,1) both",
        kenburns: "kenburns 7s ease-out both",
        growLine: "growLine 6.5s linear both",
      },
    },
  },
  plugins: [],
};
