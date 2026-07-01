import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0908",
        night: "#16110f",
        aurora: "#ff5a1f",
        lilac: "#e6c7a9",
        pearl: "#fff7e8",
        cyanSoft: "#f8b66a",
        fresco: "#b18a65",
        olive: "#8b7b53",
        vermilion: "#ff4d1f"
      },
      boxShadow: {
        glow: "0 0 38px rgba(255, 83, 31, 0.26)",
        glass: "0 26px 80px rgba(0, 0, 0, 0.42)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
