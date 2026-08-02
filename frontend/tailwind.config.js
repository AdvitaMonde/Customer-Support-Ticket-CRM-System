/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f5ff",
          100: "#e0eaff",
          200: "#c1d4ff",
          300: "#94b3ff",
          400: "#6188ff",
          500: "#3b63f7",
          600: "#2745db",
          700: "#2036b0",
          800: "#1e2f8c",
          900: "#1d2b6e",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 20px -4px rgba(24, 39, 75, 0.08), 0 4px 8px -4px rgba(24, 39, 75, 0.06)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
