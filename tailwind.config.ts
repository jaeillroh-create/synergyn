import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Stone (Warm Neutral)
        stone: {
          25: "#FCFAF8",
          50: "#F8F7F5",
          100: "#F5F5F4",
          200: "#E7E5E4",
          300: "#D6D3D1",
          400: "#A8A29E",
          500: "#78716C",
          600: "#57534E",
          700: "#44403C",
          800: "#292524",
          900: "#1C1917",
          950: "#0C0A09",
        },

        // Synergy Indigo
        synergy: {
          50: "#EEF2FF",
          100: "#DBE4FE",
          200: "#BAC8FF",
          300: "#8FA4FA",
          400: "#5C75F0",
          500: "#3D5FE0",
          600: "#2E4FBF",
          700: "#243F9E",
          800: "#1C337F",
          900: "#152864",
          950: "#0E1B45",
          DEFAULT: "#2E4FBF",
        },

        // Semantic
        success: {
          DEFAULT: "#16A34A",
          bg: "#F0FDF4",
          border: "#86EFAC",
          fg: "#14532D",
        },
        warning: {
          DEFAULT: "#D97706",
          bg: "#FFFBEB",
          border: "#FCD34D",
          fg: "#92400E",
        },
        danger: {
          DEFAULT: "#DC2626",
          bg: "#FEF2F2",
          border: "#FECACA",
          fg: "#991B1B",
        },
        info: {
          DEFAULT: "#2E4FBF",
          bg: "#EEF2FF",
          border: "#BAC8FF",
          fg: "#152864",
        },

        // Semantic aliases
        "text-primary": "#1C1917",
        "text-secondary": "#44403C",
        "text-tertiary": "#78716C",
        "text-disabled": "#A8A29E",
        "text-inverse": "#FFFFFF",
        "text-accent": "#2E4FBF",

        "surface-base": "#FFFFFF",
        "surface-subtle": "#F8F7F5",
        "surface-muted": "#F5F5F4",
        "surface-inverse": "#1C1917",

        "border-subtle": "#F5F5F4",
        "border-DEFAULT": "#E7E5E4",
        "border-strong": "#D6D3D1",
        "border-accent": "#BAC8FF",
        "border-focus": "#3D5FE0",
      },

      fontFamily: {
        sans: [
          "var(--font-pretendard)",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "Helvetica Neue",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "Fira Code", "ui-monospace", "monospace"],
      },

      fontSize: {
        "2xs": ["11px", { lineHeight: "16px", letterSpacing: "0" }],
        xs: ["12px", { lineHeight: "18px", letterSpacing: "-0.005em" }],
        sm: ["14px", { lineHeight: "22px", letterSpacing: "-0.01em" }],
        base: ["16px", { lineHeight: "26px", letterSpacing: "-0.01em" }],
        lg: ["18px", { lineHeight: "28px", letterSpacing: "-0.015em" }],
        xl: ["20px", { lineHeight: "30px", letterSpacing: "-0.02em" }],
        "2xl": ["24px", { lineHeight: "32px", letterSpacing: "-0.025em" }],
        "3xl": ["30px", { lineHeight: "38px", letterSpacing: "-0.03em" }],
        "4xl": ["36px", { lineHeight: "42px", letterSpacing: "-0.035em" }],
        "5xl": ["48px", { lineHeight: "54px", letterSpacing: "-0.04em" }],
        "6xl": ["60px", { lineHeight: "64px", letterSpacing: "-0.045em" }],
        display: ["72px", { lineHeight: "76px", letterSpacing: "-0.05em" }],
      },

      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        black: "900",
      },

      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.025em",
        normal: "-0.01em",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.08em",
      },

      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
      },

      maxWidth: {
        "container-narrow": "720px",
        "container-default": "1024px",
        "container-wide": "1280px",
        "hero-text": "780px",
        prose: "65ch",
      },

      borderRadius: {
        DEFAULT: "8px",
        xs: "4px",
        sm: "6px",
        md: "10px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
        "4xl": "32px",
      },

      boxShadow: {
        xs: "0 1px 2px rgba(28, 25, 23, 0.04)",
        sm: "0 1px 3px rgba(28, 25, 23, 0.06), 0 1px 2px rgba(28, 25, 23, 0.04)",
        md: "0 4px 6px rgba(28, 25, 23, 0.06), 0 2px 4px rgba(28, 25, 23, 0.04)",
        lg: "0 10px 15px rgba(28, 25, 23, 0.08), 0 4px 6px rgba(28, 25, 23, 0.04)",
        focus: "0 0 0 3px rgba(46, 79, 191, 0.18)",
        "focus-danger": "0 0 0 3px rgba(220, 38, 38, 0.18)",
      },

      transitionDuration: {
        fast: "150ms",
        normal: "200ms",
        slow: "300ms",
        slower: "400ms",
      },

      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
        in: "cubic-bezier(0.4, 0, 1, 1)",
        out: "cubic-bezier(0, 0, 0.2, 1)",
        "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "underline-reveal": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },

      animation: {
        "fade-in": "fade-in 400ms ease-out forwards",
        "fade-in-up": "fade-in-up 500ms ease-out forwards",
        "fade-in-up-1": "fade-in-up 500ms ease-out 100ms forwards",
        "fade-in-up-2": "fade-in-up 500ms ease-out 200ms forwards",
        "fade-in-up-3": "fade-in-up 500ms ease-out 300ms forwards",
      },

      zIndex: {
        base: "0",
        raised: "10",
        "promo-bar": "15",
        sticky: "20",
        "floating-cta": "25",
        dropdown: "30",
        overlay: "40",
        modal: "50",
        popover: "60",
        toast: "70",
        tooltip: "80",
      },
    },
  },
  plugins: [],
};

export default config;
