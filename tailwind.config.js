/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
    './js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#34d399',
          DEFAULT: '#059669',
          dark: '#064e3b'
        },
        surface: '#090e17'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif']
      },
      spacing: {
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem'
      }
    }
  },
  plugins: []
}
