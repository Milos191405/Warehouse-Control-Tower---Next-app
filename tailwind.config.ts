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
        ct: {
          bg: "#0B0F17",
          surface: "#111620",
          card: "#141B26",
          border: "#2A3648",
          emerald: "#10B981",
          cyan: "#38BDF8",
          amber: "#F59E0B",
          coral: "#EF4444",
        },
      },
    },
  },
  plugins: [],
};

export default config;
