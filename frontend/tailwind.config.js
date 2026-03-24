/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        foreground: "#FAFAFA",
        card: "#0A0A0A",
        "card-foreground": "#FFFFFF",
        popover: "#0A0A0A",
        "popover-foreground": "#FFFFFF",
        primary: "#39FF14",
        "primary-foreground": "#000000",
        secondary: "#1A1A1A",
        "secondary-foreground": "#FFFFFF",
        muted: "#18181B",
        "muted-foreground": "#A1A1AA",
        accent: "#CCFF00",
        "accent-foreground": "#000000",
        border: "#27272A",
        success: "#22C55E",
        warning: "#EAB308",
        error: "#EF4444",
        info: "#3B82F6",
      },
      fontFamily: {
        heading: ['Barlow Condensed', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}