import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A1E2B',
        mist: '#F4F2ED',
        ocean: {
          DEFAULT: '#1B6CA8',
          dark: '#14547F',
        },
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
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
