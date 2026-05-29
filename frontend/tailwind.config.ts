import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0effe',
          100: '#e4e1fd',
          200: '#ccc7fc',
          300: '#ab9ff8',
          400: '#876ef3',
          500: '#6C63FF',
          600: '#5a4ee8',
          700: '#4b3dd0',
          800: '#3e33aa',
          900: '#352e87',
          950: '#201b52',
        },
        accent: {
          50:  '#fff1f3',
          100: '#ffe4e8',
          200: '#ffccd6',
          300: '#ff9fb1',
          400: '#ff6584',
          500: '#f83b60',
          600: '#e51d4a',
          700: '#c1133d',
          800: '#a11338',
          900: '#891536',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      borderRadius: {
        card: '0.75rem',
        modal: '1rem',
      },
      boxShadow: {
        card: '0 2px 8px 0 rgba(0,0,0,0.08)',
        'card-hover': '0 8px 24px 0 rgba(108,99,255,0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.45s cubic-bezier(0.16,1,0.3,1) both',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        shimmer: 'shimmer 1.6s infinite linear',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)' },
          to:   { transform: 'translateX(0)' },
        },
        shimmer: {
          from: { backgroundPosition: '-200% 0' },
          to:   { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
