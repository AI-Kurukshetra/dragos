import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0e0f14',
        surface: '#151827',
        surfaceMuted: '#1b1f35',
        accent: '#49dcb1',
        accentSoft: '#2a9d8f',
        warning: '#f4b860',
        danger: '#ff6b6b',
        ink: '#f5f7ff',
        inkMuted: '#c7ccdd'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular']
      },
      boxShadow: {
        glow: '0 0 40px rgba(73, 220, 177, 0.2)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSoft: 'pulseSoft 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
