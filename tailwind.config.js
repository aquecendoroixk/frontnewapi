/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          900: '#0a0f1a', // mais escuro
          800: '#0f1724',
          700: '#142034',
        },
        primary: {
          500: '#3b82f6', // azul médio
          400: '#60a5fa',
        },
        success: {
          500: '#16a34a', // verde
          400: '#22c55e',
        },
        warning: {
          500: '#d97706', // âmbar
          400: '#f59e0b',
        },
        danger: {
          500: '#dc2626', // vermelho
          400: '#ef4444',
        },
      },
    },
  },
  plugins: [],
};
