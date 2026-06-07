import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07070b",
        "bg-soft": "#0d0d15",
        surface: "#12121c",
        "surface-2": "#171723",
        line: "rgba(255,255,255,0.08)",
        ink: "#f4f4f8",
        muted: "#9a9ab0",
        violet: "#7c5cff",
        teal: "#00e0c6",
        pink: "#ff5d8f",
      },
      fontFamily: {
        sans: ["var(--font-space)", "system-ui", "sans-serif"],
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        grad: "linear-gradient(120deg, #7c5cff 0%, #00e0c6 55%, #ff5d8f 100%)",
        "grad-soft": "linear-gradient(120deg, rgba(124,92,255,0.15), rgba(0,224,198,0.15))",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      borderRadius: {
        xl2: "20px",
      },
      keyframes: {
        pulseDot: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        floatY: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        gradShift: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        building: {
          "0%": { left: "-45%" },
          "100%": { left: "100%" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        scrollLine: {
          "0%": { top: "-50%" },
          "100%": { top: "100%" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.9s ease-in-out infinite",
        floatY: "floatY 7s ease-in-out infinite",
        gradShift: "gradShift 4s ease infinite",
        building: "building 2.4s cubic-bezier(0.22,1,0.36,1) infinite",
        spinSlow: "spinSlow 16s linear infinite",
        scrollLine: "scrollLine 2s cubic-bezier(0.22,1,0.36,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
