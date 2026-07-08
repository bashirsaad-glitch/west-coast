/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        coffee: {
          light: '#5c3d2e',
          DEFAULT: '#3E2723',
          dark: '#271711',
        },
        espresso: '#1A1A1A',
        cream: {
          light: '#FAF9F6',
          DEFAULT: '#F5E6D3',
          dark: '#E6D2B8',
        },
        caramel: {
          light: '#D9B480',
          DEFAULT: '#C89B5E',
          dark: '#A67C43',
        },
        warmwhite: '#FAF9F6',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'serif'],
      },
      animation: {
        'steam-slow': 'steam 8s ease-in-out infinite',
        'steam-medium': 'steam 6s ease-in-out infinite',
        'steam-fast': 'steam 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(0) scale(1) translateX(0)', opacity: 0 },
          '15%': { opacity: 0.6 },
          '50%': { transform: 'translateY(-80px) scale(1.3) translateX(15px)', opacity: 0.3 },
          '80%': { opacity: 0.1 },
          '100%': { transform: 'translateY(-160px) scale(1.6) translateX(-15px)', opacity: 0 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        }
      }
    },
  },
  plugins: [],
}
