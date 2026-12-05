import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

export default {
  content: ["./app/**/*.{ts,tsx}", "./content/**/*.mdx", "./public/**/*.svg"],
  theme: {
    extend: {
      fontFamily: {
        sans: "var(--font-inter), system-ui, sans-serif",
        display: "var(--font-satoshi), system-ui, sans-serif",
        mono: ["var(--font-geist-mono)"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.125rem", letterSpacing: "0em" }],
        sm: ["0.875rem", { lineHeight: "1.375rem", letterSpacing: "-0.006em" }],
        base: ["1rem", { lineHeight: "1.5625rem", letterSpacing: "-0.011em" }],
        lg: ["1.125rem", { lineHeight: "1.75rem", letterSpacing: "-0.014em" }],
        xl: ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.017em" }],
        "2xl": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.019em" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem", letterSpacing: "-0.021em" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem", letterSpacing: "-0.022em" }],
        "5xl": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "6xl": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },
      colors: {
        // Godawari Hacks teal: buttons, links, focus rings, the dark band.
        brand: {
          DEFAULT: "#084750",
          light: "#0a5a63",
          dark: "#063a40",
        },
        // Hairline used for the page grid: section rules and cell dividers.
        "grid-border": colors.neutral[200],
      },
      // Width of the framed content column every section sits in.
      maxWidth: {
        "grid-width": "1080px",
      },
      width: {
        "grid-width": "1080px",
      },
      keyframes: {
        "slide-up-fade": {
          "0%": { opacity: "0", transform: "translateY(var(--offset, 2px))" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "slide-up-fade": "slide-up-fade 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fade-in 0.2s ease-out forwards",
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [],
} satisfies Config;
