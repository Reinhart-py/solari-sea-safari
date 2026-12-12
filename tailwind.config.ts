import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#081220',
          soft: '#0E2234',
        },
        gold: {
          DEFAULT: '#C6A15B',
          dark: '#A9863F',
        },
        mist: '#F4F1EA',
        // the original markup uses `ocean` for the accent; keep it mapped
        // to the gold so existing class names stay valid.
        ocean: {
          DEFAULT: '#C6A15B',
          dark: '#A9863F',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['var(--font-display)', 'Cormorant', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      maxWidth: {
        shell: '80rem',
      },
    },
  },
  plugins: [],
};

export default config;
