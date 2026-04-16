import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cyber-dark': '#050a0e',
        'cyber-bg': '#0a0f1a',
        'cyber-input': '#0a1428',
        'cyber-cyan': '#00f2ff',
        'cyber-blue': '#0080ff',
        'cyber-amber': '#fbbf24',
      },
      fontFamily: {
        mono: ['var(--font-geist-mono)', 'monospace'],
        sans: ['var(--font-geist-sans)', 'sans-serif'],
      },
      animation: {
        'pulse-cyan': 'pulse-cyan 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'terminal-blink': 'terminal-blink 1s step-2 infinite',
      },
      keyframes: {
        'pulse-cyan': {
          '0%, 100%': { opacity: '1', color: '#00f2ff' },
          '50%': { opacity: '0.5', color: '#0080ff' },
        },
        'terminal-blink': {
          '0%, to': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      backgroundImage: {
        'gradient-cyber': 'linear-gradient(135deg, #00f2ff 0%, #0080ff 100%)',
        'gradient-amber': 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
