/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "JetBrains Mono",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "monospace",
        ],
        mono: ["JetBrains Mono", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        ink: "#0f1e2f",
        panel: "#15304f",
        mist: "#244f63",
        cream: "#f3ddb6",
        mint: "#6bb58f",
        gold: "#db9055",
        coral: "#d26732",
        line: "rgba(243, 221, 182, 0.18)",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(8, 18, 32, 0.42)",
      },
    },
  },
  plugins: [],
};
