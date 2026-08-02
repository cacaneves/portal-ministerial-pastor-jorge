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
        navy: {
          DEFAULT: "#0D1B2A",
          dark: "#080f18",
          medium: "#0a1520",
          light: "#0f2030",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#e8cc6a",
          dark: "#a8891f",
        },
        cream: {
          DEFAULT: "#EDE7D6",
          light: "#F5F0E0",
          muted: "#c8c0a8",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
