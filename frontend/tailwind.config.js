/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        softblue: '#EAF3F8',
        mutedblue: '#D6E8F2',
        teal: { DEFAULT: '#0F766E', dark: '#0B5E57', light: '#E6F4F1' },
        ink: '#0F172A',
        skyblue: '#2563EB',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', '"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
