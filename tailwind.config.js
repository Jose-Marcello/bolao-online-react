/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Aqui podemos criar o seu Verde Gramado oficial se quiser usar como classe
        'gramado': '#064e3b',
        'grafite': '#0f172a',
      }
    },
  },
  plugins: [],
} 