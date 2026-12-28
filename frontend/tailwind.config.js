/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          primary: '#ff6600',
          secondary: '#7c3aed',
          accent: '#3b82f6',
        },
      },
    },
  },
  plugins: [],
}
