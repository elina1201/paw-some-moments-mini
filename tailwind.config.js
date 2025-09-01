/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx,vue}',
    './components/**/*.{js,jsx,ts,tsx,vue}',
    './App.vue'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3C7EFF',
          50: '#E6F0FF',
          100: '#D1E3FF',
          200: '#A3C7FF',
          300: '#75ABFF',
          400: '#478FFF',
          500: '#3C7EFF',
          600: '#0A5EFF',
          700: '#0047D1',
          800: '#00349A',
          900: '#002062'
        }
      }
    }
  },
  plugins: [],
  corePlugins: {
    preflight: false
  }
}