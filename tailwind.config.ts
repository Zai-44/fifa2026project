/** @type {import('tailwindcss').Config} */
export default  {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fifa-blue': '#324EFD',
        'fifa-purple': '#6300E9',
        'fifa-green': '#B1E804',
        'fifa-yellow': '#EEFF46',
        'fifa-red': '#F23005',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}