/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#0F172A',
        'navy': '#1E293B',
        'slate': '#475569',
        'silver': '#94A3B8',
        'pearl': '#F1F5F9',
        'cloud': '#F8FAFC',
        'amber': '#F59E0B',
        'amber-dark': '#D97706',
        'cream': '#FFFBEB',
        'divider': '#E2E8F0',
        'divider-light': '#F1F5F9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Source Code Pro', 'monospace'],
      },
      fontSize: {
        '10xl': ['120px', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        '9xl': ['96px', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
      },
      maxWidth: {
        'report': '920px',
      },
    },
  },
  plugins: [],
};