/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0F1D3A',
          gold: '#AA8B49',
          goldLight: '#C3A562',
        }
      }
    },
  },
  plugins: [],
}
