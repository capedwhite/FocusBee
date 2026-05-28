import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        theme: {
  extend: {
          colors: {
        primary: "#71B8FF",
        primaryHover: "#3B82F6",

        secondary: "#E2E8F0",

        background: "#F8FAFF",
        surface: "#FFFFFF",

        text: "#1E293B",
        muted: "#64748B",

        danger: "#DC2626",
        success: "#22C55E",
      },
    spacing: {
      xs: "4px",
      sm: "8px",
      md: "16px",
      lg: "24px",
      xl: "32px",
      "2xl": "48px",
    },

    fontSize: {
      sm: "14px",
      base: "16px",
      lg: "20px",
      xl: "24px",
      "2xl": "32px",
      "3xl": "48px",
    },

    borderRadius: {
      sm: "6px",
      md: "12px",
      lg: "16px",
      xl: "24px",
    },
  },
}
    },
  },
  plugins: [],
}

export default config