/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0D0D0F',
        surface: '#141418',
        elevated: '#1A1A1F',
        accent: {
          cyan: '#00D4FF',
          blue: '#3B82F6',
          purple: '#8B5CF6',
        },
        text: {
          primary: '#F4F4F5',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        glass: {
          fill: 'rgba(255,255,255,0.04)',
          border: 'rgba(255,255,255,0.08)',
        },
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem,5vw,4.5rem)', { lineHeight: 1.1, letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem,4vw,3rem)', { lineHeight: 1.2, letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.5rem,2.5vw,2rem)', { lineHeight: 1.3, letterSpacing: '-0.02em' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      maxWidth: {
        content: '1280px',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        glow: '0 24px 48px rgba(0,212,255,0.08)',
        'glow-sm': '0 8px 32px rgba(0,212,255,0.06)',
        soft: '0 8px 32px rgba(0,0,0,0.4)',
        'card-hover': '0 24px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,212,255,0.2)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        micro: '150ms',
        small: '250ms',
        medium: '400ms',
      },
      backdropBlur: {
        glass: '16px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
