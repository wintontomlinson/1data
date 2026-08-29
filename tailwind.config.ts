import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Single accent colour for the whole system.
        brand: {
          50: '#eef4ff',
          100: '#dae6ff',
          200: '#bdd2ff',
          300: '#90b4ff',
          400: '#5b8bfc',
          500: '#3563e9',
          600: '#2247d6',
          700: '#1c37ad',
          800: '#1b3189',
          900: '#1b2d6c',
          950: '#141d42',
        },
        ink: {
          DEFAULT: '#0b1020',
          soft: '#39415c',
          muted: '#666f8b',
        },
        line: '#e5e8f0',
        surface: {
          DEFAULT: '#ffffff',
          subtle: '#f7f8fc',
          sunken: '#eff1f8',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-sm': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['3rem', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        'display-lg': ['3.75rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
      },
      borderRadius: {
        lg: '0.625rem',
        xl: '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(11 16 32 / 0.05)',
        sm: '0 1px 3px 0 rgb(11 16 32 / 0.08), 0 1px 2px -1px rgb(11 16 32 / 0.06)',
        md: '0 4px 12px -2px rgb(11 16 32 / 0.08), 0 2px 6px -2px rgb(11 16 32 / 0.05)',
        lg: '0 12px 32px -8px rgb(11 16 32 / 0.12), 0 4px 10px -4px rgb(11 16 32 / 0.06)',
        ring: '0 0 0 1px rgb(11 16 32 / 0.06)',
        brand: '0 10px 24px -8px rgb(53 99 233 / 0.45)',
      },
      maxWidth: {
        container: '76rem',
        prose: '42rem',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
