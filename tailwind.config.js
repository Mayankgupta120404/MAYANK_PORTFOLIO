/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          50: "#F7F7F5",
          100: "#EDEEEB",
          800: "#131C2E",
          900: "#0B1220",
          950: "#070B14",
        },
        paper: "#F7F7F5",
        amber: {
          DEFAULT: "#E8A33D",
          light: "#F4C378",
          dim: "#B9812C",
        },
        teal: {
          DEFAULT: "#3D8B8B",
          light: "#5FADAD",
          dim: "#2A6363",
        },
        slate: {
          soft: "#5A6472",
          line: "#232D3F",
        },
      },
      fontFamily: {
        display: [
          "Space Grotesk",
          "Avenir Next",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        body: [
          "Inter",
          "Inter Tight",
          "Segoe UI",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "IBM Plex Mono",
          "SFMono-Regular",
          "Consolas",
          "Menlo",
          "ui-monospace",
          "monospace",
        ],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(232,163,61,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(232,163,61,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "44px 44px",
      },
      animation: {
        "ticker-scroll": "ticker-scroll 28s linear infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "sparkline-draw": "sparkline-draw 2.4s ease-in-out forwards",
        blink: "blink 1.1s step-end infinite",
      },
      keyframes: {
        "ticker-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "sparkline-draw": {
          "0%": { strokeDashoffset: "600" },
          "100%": { strokeDashoffset: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
