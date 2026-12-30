/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./*.html', './js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Instrument Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          cyan: '#00d9f9',
          mint: '#34f5c5',
          blue: '#3b82f6',
          indigo: '#6366f1',
          void: '#030712',
          console: '#0b1224',
        },
      },
    },
  },
  plugins: [],
};
