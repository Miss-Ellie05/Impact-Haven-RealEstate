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
        haven: {
          blue: "#2563eb",
          "blue-dark": "#1d4ed8",
          green: "#10b981",
          "green-dark": "#059669",
          "green-light": "#dcfce7",
          dark: "#0f172a",
          card: "#ffffff",
          muted: "#64748b",
          border: "#e2e8f0",
        },
      },
    },
  },
  plugins: [],
};
export default config;
