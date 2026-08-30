/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF6',
          100: '#FBF8F1',
          200: '#F5EFE3',
          300: '#EDE3CF',
          400: '#E0D2B4',
        },
        charcoal: {
          50: '#6B6862',
          100: '#524F4A',
          200: '#3D3B37',
          300: '#2B2A28',
          400: '#1E1D1B',
        },
        terracotta: {
          50: '#F7E6DE',
          100: '#EFC4B0',
          200: '#E3A384',
          300: '#D27F5C',
          400: '#C36A4B',
          500: '#A8533A',
          600: '#8A4230',
        },
        saffron: {
          50: '#FBEDD3',
          100: '#F4D79A',
          200: '#EFBE5E',
          300: '#E8A33D',
          400: '#D08A28',
          500: '#A86C1E',
        },
        olive: {
          50: '#EAEEDF',
          100: '#CFD7B6',
          200: '#A4B083',
          300: '#7E8C5E',
          400: '#6B7A4F',
          500: '#57603F',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(43, 42, 40, 0.08)',
        card: '0 8px 30px -8px rgba(43, 42, 40, 0.12)',
        warm: '0 8px 30px -6px rgba(195, 106, 75, 0.25)',
        lift: '0 16px 40px -12px rgba(43, 42, 40, 0.22)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        'breathe': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.06)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
        'scale-in': 'scale-in 0.35s ease-out both',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
};
