/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bmwBlack: '#000000',
        bmwGraphite: '#2b2b2b',
        bmwSilver: '#c0c0c0',
        bmwBlue: '#0e62c8',
      },
      fontFamily: {
        orbitron: ['"Orbitron"', 'sans-serif'],
        rajdhani: ['"Rajdhani"', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
