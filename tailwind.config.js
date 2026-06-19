/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C84B31',
        secondary: '#D4A574',
        accent: '#8B2500',
        background: '#FFF8F0',
        surface: '#FFF3E6',
        text: '#2C1810',
        'text-muted': '#7A5C4E',
        border: '#E8D5C4',
      },
      fontFamily: {
        sans: ['Source Sans Pro', 'Noto Sans Tamil', 'sans-serif'],
        serif: ['Playfair Display', 'Noto Sans Tamil', 'serif'],
        tamil: ['Noto Sans Tamil', 'Source Sans Pro', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.875rem',
        '4xl': '2.5rem',
      },
      boxShadow: {
        'warm': '0 10px 40px rgba(200, 75, 49, 0.1)',
        'warm-lg': '0 20px 60px rgba(200, 75, 49, 0.15)',
      },
    },
  },
  plugins: [],
}
