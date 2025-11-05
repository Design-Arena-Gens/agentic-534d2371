import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Poppins", "var(--font-sans)", "system-ui"],
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f1f5ff",
          100: "#dce7ff",
          200: "#b3cbff",
          300: "#84acff",
          400: "#4f84ff",
          500: "#1f62ff",
          600: "#0d47e6",
          700: "#0837b4",
          800: "#072b8a",
          900: "#061f60"
        }
      }
    }
  },
  plugins: []
};

export default config;
