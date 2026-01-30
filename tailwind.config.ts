import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f5f7fa",
          100: "#e6ecf3",
          200: "#c9d5e3",
          300: "#a7b9d0",
          400: "#7b94b7",
          500: "#54719a",
          600: "#3d577c",
          700: "#2f425f",
          800: "#223046",
          900: "#171f2f"
        }
      }
    }
  },
  plugins: []
};

export default config;
