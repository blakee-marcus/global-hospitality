/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#809a4b",
          dark: "#5a6d2c",
          light: "#cdd9ae",
          accent: "#f7f4ed",
        },
        neutral: {
          900: "#1f1f1f",
          800: "#3a3a3a",
          100: "#f8f8f8",
        },
      },
      fontFamily: {
        heading: ['"Roboto Slab"', "serif"],
        body: ['"Open Sans"', "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 8px rgba(0, 0, 0, 0.06)",
        "card-hover": "0 4px 16px rgba(0, 0, 0, 0.10)",
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};