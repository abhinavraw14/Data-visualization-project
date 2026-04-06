/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f4f8ff",
          100: "#dfeaff",
          200: "#c1d7ff",
          300: "#95b8ff",
          400: "#5e8fff",
          500: "#2f63f5",
          600: "#234cce",
          700: "#1f3da7",
          800: "#203686",
          900: "#1f3068"
        },
        accent: {
          400: "#2dd4bf",
          500: "#14b8a6"
        }
      },
      boxShadow: {
        glow: "0 20px 60px rgba(47, 99, 245, 0.18)",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.15) 1px, transparent 0)",
      }
    },
  },
  plugins: [],
};
