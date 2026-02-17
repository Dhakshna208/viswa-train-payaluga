/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          600: "#2563eb",
          700: "#1d4ed8",
        },
        accent: {
          500: "#f59e0b",
        },
      },
    },
  },
  plugins: [],
};
