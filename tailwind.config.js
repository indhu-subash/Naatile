/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EC',
        beige: '#F2E4CD',
        forest: {
          DEFAULT: '#174C3C',
          50: '#E8F0ED',
          100: '#C9DAD3',
          200: '#9BB8AC',
          300: '#6D9786',
          400: '#3F7560',
          500: '#174C3C',
          600: '#123D31',
          700: '#0E2E26',
          800: '#0A1F1A',
          900: '#06100D',
        },
        gold: {
          DEFAULT: '#C99535',
          50: '#FBF3E2',
          100: '#F5E2BD',
          200: '#EBC97E',
          300: '#DDB04F',
          400: '#C99535',
          500: '#A87A26',
          600: '#87601E',
          700: '#654717',
          800: '#432E0F',
          900: '#221708',
        },
        brown: {
          DEFAULT: '#6B4226',
          50: '#F0E7DF',
          100: '#DCC9B8',
          200: '#B8967A',
          300: '#946B4E',
          400: '#7A5638',
          500: '#6B4226',
          600: '#53341A',
          700: '#3B2713',
          800: '#24190B',
          900: '#0C0904',
        },
        charcoal: '#262626',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px -2px rgba(23, 76, 60, 0.08), 0 1px 3px -1px rgba(23, 76, 60, 0.06)',
        cardhover: '0 16px 40px -8px rgba(23, 76, 60, 0.18), 0 4px 12px -2px rgba(23, 76, 60, 0.10)',
        soft: '0 4px 24px -6px rgba(38, 38, 38, 0.10)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};
