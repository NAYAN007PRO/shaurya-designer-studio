/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF5EF',
        champagne: '#F6EAE0',
        blush: '#EEDAD0',
        maroon: {
          DEFAULT: '#5E1328',
          deep: '#460B1B',
          rich: '#731A34',
          soft: '#8E2946',
        },
        gold: {
          DEFAULT: '#C79A6B',
          light: '#E3C6A4',
          dark: '#9B6F43',
        },
        ink: {
          DEFAULT: '#33121B',
          muted: '#6E4C55',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Sans Gujarati"', '"Noto Sans Devanagari"', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Gujarati"', '"Noto Sans Devanagari"', 'sans-serif'],
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'cursive'],
        gujarati: ['"Noto Sans Gujarati"', '"Noto Serif Gujarati"', '"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        boutique: '0 20px 50px -15px rgba(70, 11, 27, 0.16)',
        card: '0 12px 32px -10px rgba(70, 11, 27, 0.12)',
        glow: '0 0 40px rgba(199, 154, 107, 0.35)',
      },
    },
  },
  plugins: [],
};
