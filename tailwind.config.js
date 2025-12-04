/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0c2661',
          50: '#e6eaf0',
          100: '#b3c0d6',
          200: '#8096bc',
          300: '#4d6ca2',
          400: '#1a4288',
          500: '#0c2661',
          600: '#0a1f4d',
          700: '#081839',
          800: '#061125',
          900: '#040a11',
        },
        beige: {
          DEFAULT: '#F5EDE3',
          light: '#F5EDE3',
        },
        gray: {
          neutral: '#7A7A7A',
        },
      },
    },
  },
  plugins: [],
}

