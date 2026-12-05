/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfcf9',
          100: '#f7f4ec',
          200: '#efe9da',
          300: '#e3d9c2',
        },
        ink: {
          50: '#f6f6f4',
          100: '#e8e8e3',
          200: '#cfcfc7',
          300: '#a8a89e',
          400: '#7a7a70',
          500: '#52524a',
          600: '#36362f',
          700: '#232320',
          800: '#161614',
          900: '#0c0c0b',
        },
        accent: {
          50: '#fff3ee',
          100: '#ffe1d4',
          200: '#ffc3a8',
          300: '#ff9b70',
          400: '#fb7240',
          500: '#e8541f',
          600: '#c83f12',
          700: '#9c2f10',
          800: '#6e2210',
          900: '#3d130a',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        editorial: '1180px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'scroll-bob': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'grow-line': {
          '0%': { transform: 'scaleY(0)' },
          '100%': { transform: 'scaleY(1)' },
        },
        'flip-in': {
          '0%': { transform: 'rotateY(90deg)', opacity: '0' },
          '100%': { transform: 'rotateY(0)', opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fade-in 0.6s ease forwards',
        'marquee': 'marquee 40s linear infinite',
        'scroll-bob': 'scroll-bob 1.8s ease-in-out infinite',
        'grow-line': 'grow-line 0.9s ease forwards',
        'flip-in': 'flip-in 0.5s ease forwards',
      },
    },
  },
  plugins: [],
};
