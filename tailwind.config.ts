import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f0f6ff",
          100: "#d9e7ff",
          200: "#b0ceff",
          300: "#7daeff",
          400: "#518bff",
          500: "#2f6cff",
          600: "#1c4fe6",
          700: "#163ec2",
          800: "#13359d",
          900: "#112d7f"
        }
      }
    }
  },
  plugins: []
};

export default config;
