import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: "#0B0B0F",
        coral: {
          50: "#FFF1F3",
          100: "#FFE0E5",
          400: "#FF7A8C",
          500: "#FB5570",
          600: "#E5384F",
          700: "#C42A40",
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "bubble-in": {
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "chat-ping": {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "75%, 100%": { transform: "scale(1.7)", opacity: "0" },
        },
        "dash-in": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "float-slow": "float 7s ease-in-out infinite",
        "chat-ping": "chat-ping 2.4s cubic-bezier(0,0,0.2,1) infinite",
        "dash-in": "dash-in 0.35s cubic-bezier(0.22,1,0.36,1)",
      },
    },
  },
  plugins: [],
};

export default config;
