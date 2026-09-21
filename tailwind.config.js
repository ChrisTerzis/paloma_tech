/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        navy: {
          DEFAULT: "#1e3a5f",
          deep: "#152a45",
        },
      },
      maxWidth: {
        page: "1440px",
      },
    },
  },
  plugins: [],
};
