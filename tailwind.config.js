/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'cute': ['Quicksand', 'sans-serif'],
      },
      colors: {
        'blush': '#FFE4E6',
        'lavender': '#E9D5FF',
        'mint': '#D1FAE5',
        'peach': '#FED7AA',
        'sky': '#BAE6FD',
      }
    },
  },
  plugins: [],
}
