import type { Config } from "tailwindcss"
import { heroui } from "@heroui/react"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: "#080b14",
        panel: "#0d1117",
        card: "#111827",
        hover: "#1a2035",
        active: "#1e2a42",
        border: "#1f2937",
        primaryText: "#e2e8f0",
        mutedText: "#6b7280",
        accentBlue: "#2563eb",
        accentBlueLight: "#3b82f6",
        statusReview: "#7c3aed",
        statusPlanned: "#3b82f6",
        statusProgress: "#f59e0b",
        statusDone: "#22c55e",
        statusClosed: "#6b7280",
        badgePositiveBg: "#14532d",
        badgePositiveText: "#22c55e",
        badgeNegativeBg: "#7f1d1d",
        badgeNegativeText: "#ef4444"
      },
      width: {
        sidebar: "56px",
        expandedMenu: "200px",
        conversation: "300px",
        details: "280px"
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "14px"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: [
    // @ts-ignore - plugin type mismatch
    heroui({
      themes: {
        dark: {
          colors: {
            background: "#080b14",
            foreground: "#e2e8f0",
            primary: {
              DEFAULT: "#2563eb",
              foreground: "#ffffff"
            },
            default: {
              DEFAULT: "#111827",
              foreground: "#e2e8f0"
            },
            secondary: {
              DEFAULT: "#0d1117",
              foreground: "#e2e8f0"
            }
          }
        }
      }
    })
  ]
}

export default config
