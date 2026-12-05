import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#FDF8F3", dark: "#F5EDE4" },
        gold: { DEFAULT: "#D4AF37", light: "#E8D5A3", dark: "#B8942D" },
        pink: { DEFAULT: "#F8E1E7", soft: "#FCEEF2" },
        rose: "#E8B4BC",
        dark: "#3D2C2E",
        muted: "#7A6568",
      },
      fontFamily: { cairo: ["var(--font-cairo)", "sans-serif"] },
      boxShadow: {
        soft: "0 4px 20px rgba(61, 44, 46, 0.08)",
        gold: "0 4px 24px rgba(212, 175, 55, 0.25)",
        luxury: "0 8px 30px rgba(61, 44, 46, 0.12)",
      },
      borderRadius: { "4xl": "2rem" },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-gold": "linear-gradient(to left, #D4AF37, #B8942D)",
      },
    },
  },
  plugins: [],
};
export default config;
