/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#006591',
          container: '#43bbff',
          fixed: '#c9e6ff',
          fixedDim: '#89ceff',
        },
        tertiary: {
          DEFAULT: '#855300',
          container: '#f1a02b',
        },
        surface: {
          lowest: '#ffffff',
          low: '#f2f4f6',
          DEFAULT: '#eceef0',
          high: '#e6e8ea',
          highest: '#e0e3e5',
        }
      },
      fontFamily: {
        headline: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
