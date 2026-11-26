/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {
      colors:{
        'navy':'#0A2540',
        'sunset':'#FF6B35',
        'sand':'#F4F1EA',
        'charcoal':'#1F2937',
      },
      fontFamily:{
        'heading':['Playfair Display', 'serif'],
        'body':['Inter', 'sans-serif'],
      }
    },
  },
     plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.scrollbar-none': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
      });
    },
  ],
}

