/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#061526',
        slate: '#0d2238',
        cyan: '#38d8ff',
        teal: '#4de4c6',
        mist: '#e8f6ff',
      },
      boxShadow: {
        panel: '0 24px 60px rgba(5, 19, 38, 0.16)',
        glow: '0 0 0 1px rgba(56, 216, 255, 0.25), 0 12px 40px rgba(10, 34, 58, 0.24)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(56,216,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,216,255,0.08) 1px, transparent 1px)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseLine: 'pulseLine 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseLine: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
