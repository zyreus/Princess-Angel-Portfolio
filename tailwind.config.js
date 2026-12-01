/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'bg-premium-background',
    'bg-premium-background/70',
    'bg-premium-primary',
    'bg-premium-primary/20',
    'bg-premium-primary/25',
    'bg-premium-secondary',
    'bg-premium-secondary/20',
    'bg-premium-accent',
    'bg-premium-accent/15',
    'from-premium-background',
    'via-premium-background/20',
    'text-premium-text',
    'text-premium-muted',
    'text-premium-accent',
    'border-premium-accent',
    'bg-premium-accent/15',
    'shadow-glow',
    'shadow-cyan',
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          primary: '#7546A6',
          secondary: '#A987D1',
          accent: '#A987D1',
          background: '#F8F6FC',
          card: '#FFFFFF',
          text: '#292631',
          muted: '#6B6280',
        },
        brand: {
          primary: '#7546A6',
          deep: '#4C267F',
          lavender: '#A987D1',
          soft: '#E9DDF6',
          background: '#F8F6FC',
          dark: '#292631',
          light: '#FFFFFF',
        },
        /**
         * Purple-violet ramp — exact brand palette.
         * lilac-700 = #7546A6 (Primary Purple)
         * lilac-800 = #4C267F (Deep Purple)
         */
        lilac: {
          50: '#F8F6FC',
          100: '#E9DDF6',
          200: '#D8C8EC',
          300: '#C4AEE0',
          400: '#A987D1',
          500: '#8F67BB',
          600: '#8258B0',
          700: '#7546A6',
          800: '#4C267F',
          900: '#292631',
          950: '#1A1420',
          975: '#0D0A10',
        },
        accent: {
          pink: '#fce7f3',
          'pink-deep': '#fbcfe8',
          sky: '#e0f2fe',
          'sky-deep': '#bae6fd',
          butter: '#fef9c3',
        },
      },
      fontFamily: {
        display: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 48px rgba(117, 70, 166, 0.22)',
        soft: '0 12px 36px rgba(76, 38, 127, 0.10)',
        diffuse: '0 8px 28px rgba(76, 38, 127, 0.08), 0 2px 8px rgba(76, 38, 127, 0.04)',
        'diffuse-lg': '0 18px 48px rgba(76, 38, 127, 0.12), 0 4px 14px rgba(76, 38, 127, 0.06)',
        card: '0 4px 20px rgba(76, 38, 127, 0.07), inset 0 1px 0 rgba(255,255,255,0.75)',
        'card-hover': '0 12px 34px rgba(76, 38, 127, 0.14), inset 0 1px 0 rgba(255,255,255,0.85)',
        glass: '0 8px 32px rgba(76, 38, 127, 0.10), inset 0 1px 0 rgba(255,255,255,0.7)',
        'glass-lg': '0 16px 48px rgba(76, 38, 127, 0.14), inset 0 1px 0 rgba(255,255,255,0.78)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.72)',
        cyan: '0 0 42px rgba(169, 135, 209, 0.2)',
      },
      backdropBlur: {
        glass: '18px',
        'glass-lg': '28px',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        liquidFloat: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '33%': { transform: 'translate3d(12px, -10px, 0) scale(1.03)' },
          '66%': { transform: 'translate3d(-8px, 8px, 0) scale(0.98)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.65s ease-out both',
        float: 'float 5.5s ease-in-out infinite',
        liquidFloat: 'liquidFloat 14s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        gradientShift: 'gradientShift 12s ease infinite',
        shimmer: 'shimmer 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
