/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0a0a0a", soft: "#555555", line: "#e2e2e2" },
      fontFamily: { sans: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"] },
      maxWidth: { wrap: "1180px" },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
    },
  },
  plugins: [],
};
