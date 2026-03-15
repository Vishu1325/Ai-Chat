/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#06070A",
          900: "#0B0E14",
          800: "#141A25",
          700: "#1B2433",
        },
        cloud: {
          50: "#F6F8FF",
          100: "#EEF2FF",
          200: "#DDE6FF",
        },
        aurora: {
          mint: "#4AF2C8",
          sky: "#62B7FF",
          violet: "#8B7BFF",
          peach: "#FFB28B",
        },
      },
      boxShadow: {
        glass: "0 18px 60px rgba(3, 7, 18, 0.35)",
        bubble: "0 10px 30px rgba(6, 7, 10, 0.25)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

