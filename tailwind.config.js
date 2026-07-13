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
          navy: '#F57C00', // Replaced with orange for backward compatibility
          gold: '#FFC107', // Replaced with yellow for backward compatibility
          orange: '#F57C00',
          yellow: '#FFC107',
          white: '#FFFFFF',
        }
      }
    },
  },
  plugins: [],
}
