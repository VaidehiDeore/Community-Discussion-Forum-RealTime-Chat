export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: { glow: "0 0 40px rgba(99,102,241,.25)" },
      animation: { float: "float 6s ease-in-out infinite" },
      keyframes: { float: { "0%, 100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-10px)" } } }
    }
  },
  plugins: []
};
