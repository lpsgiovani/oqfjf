/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#f48c25", // Burnt Orange
        "retro-teal": "#14b8a6", // Teal
        "retro-pink": "#fbcfe8", // Soft Pink
        "retro-cream": "#fff1f2", // Very light pink background
        "background-light": "#FDFCFB",
        "ink": "#1A1A1A",
        "accent-pink": "#ffaec9",
        "accent-green": "#b5e61d",
        "accent-blue": "#99d9ea",

        // Pé de Cacau Colors
        "cacau-coffee": "#2d1a12",
        "cacau-sapphire": "#0551a7",
        "cacau-sky": "#bed3ea",
        "cacau-petal": "#f1c8df",
      },
      fontFamily: {
        "display": ["Bringbold", "'Corben'", "serif"],
        "title": ["Outfit", "sans-serif"],
        "retro": ["Titan One", "cursive"],
        "headline": ["Bringbold", "'Corben'", "serif"],
        "body": ["Outfit", "sans-serif"],
        "staatliches": ["Staatliches", "sans-serif"],
      },
      boxShadow: {
        'hard-sm': '2px 2px 0 1px #1A1A1A',
        'hard': '4px 4px 0 1px #1A1A1A',
        'hard-lg': '8px 8px 0 1px #1A1A1A',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
