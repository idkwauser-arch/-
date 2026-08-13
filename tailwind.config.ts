import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#04030a",
        cosmic: {
          950: "#07050f",
          900: "#0c0818",
          800: "#150f28",
        },
        violet: {
          DEFAULT: "#5b3ea6",
          deep: "#2c1a52",
        },
        indigo: {
          DEFAULT: "#3d3b8e",
        },
        electric: "#3fa8ff",
        gold: {
          DEFAULT: "#f4e3b2",
          bright: "#fff3d6",
        },
        emerald: {
          life: "#3fd6ac",
        },
        amber: {
          human: "#e8a35c",
        },
      },
      fontFamily: {
        vazir: ["var(--font-vazir)", "Tahoma", "sans-serif"],
      },
      letterSpacing: {
        cinematic: "0.02em",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
