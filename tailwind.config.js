/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          900: '#0f1620',
          800: '#161f2c',
          700: '#1f2b3a',
          600: '#2a3a4d',
        },
        accent: {
          DEFAULT: '#7c5cff',
          light: '#a98bff',
          dark: '#5b3df0',
        },
        teal: {
          DEFAULT: '#2dd4bf',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 25px rgba(124, 92, 255, 0.25)',
      },
    },
  },
  plugins: [],
}
