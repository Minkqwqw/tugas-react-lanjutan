import flowbitePlugin from 'flowbite/plugin';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite-react/dist/esm/**/*.mjs"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e0f2f2',
          100: '#b3e0e0',
          200: '#80cccc',
          300: '#4db8b8',
          400: '#24b1b1', // Secondary palette
          500: '#007979', // Primary palette
          600: '#006e6e',
          700: '#006060',
          800: '#005252',
          900: '#003d3d',
        }
      }
    },
  },
  plugins: [
    flowbitePlugin
  ],
}
