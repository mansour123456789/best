import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1B2366',
          blue: '#303A96',
          'blue-light': '#474B9F',
          'blue-soft': '#EEF0FA',
          red: '#EB2D2E',
          'red-cta': '#C81E24',
          'red-hover': '#A5161B',
          'red-light': '#FF7A7B',
        },
        ink: '#1B2430',
        muted: '#5F6B7A',
        line: '#D9DEE6',
        'bg-alt': '#F2F5F9',
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        arabic: ['var(--font-arabic)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1240px',
      },
      boxShadow: {
        brand: '0 8px 24px rgba(27, 35, 102, 0.10)',
        'brand-lg': '0 16px 40px rgba(27, 35, 102, 0.14)',
      },
      borderRadius: {
        brand: '6px',
      },
    },
  },
  plugins: [],
};

export default config;
