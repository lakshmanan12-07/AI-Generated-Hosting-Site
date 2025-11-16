import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff1f1",
          100: "#ffd4d4",
          200: "#ffb3b3",
          300: "#ff8a8a",
          400: "#ff5b5b",
          500: "#ff2d2d",
          600: "#e02020",
          700: "#b11616",
          800: "#7f0f0f",
          900: "#3f0505"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
