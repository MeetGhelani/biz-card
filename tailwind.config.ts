import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#C59B1B",
        "gold-dark": "#B08815",
        charcoal: "#333333",
        cream: "#FDF8EE",
      },
    },
  },
  plugins: [],
};

export default config;
