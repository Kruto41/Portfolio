/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // New luxury palette
        navy: {
          950: '#000000',
          900: '#07111f',
          800: '#0f172a',
          700: '#1e293b',
        },
        accent: {
          DEFAULT: '#38bdf8',
          bright: '#0ea5e9',
          dim: '#0369a1',
        },
        ink: {
          DEFAULT: '#f8fafc',
          muted: '#cbd5e1',
          dim: '#94a3b8',
          faint: '#475569',
        },
        // keep brand for backward compat (mapped to new values)
        brand: {
          light: '#38bdf8',
          DEFAULT: '#0f172a',
          dark: '#07111f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight:   '-0.02em',
        normal:  '0em',
        wide:    '0.08em',
        widest:  '0.2em',
      },
      animation: {
        'float':       'float 7s ease-in-out infinite',
        'float-slow':  'float 10s ease-in-out infinite',
        'pulse-slow':  'pulse 4s ease-in-out infinite',
        'shimmer':     'shimmer 2.5s linear infinite',
        'border-glow': 'borderGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        borderGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%':      { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'radial-vignette': 'radial-gradient(circle at center, transparent 40%, black 100%)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
