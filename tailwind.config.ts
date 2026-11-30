import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'sans-serif'],
      },
      colors: {
        void: '#07070f',
        midnight: '#0c0b18',
        clubcard: '#111022',
        neonpink: '#ff2a85',
        neonmagenta: '#d946ef',
        neoncyan: '#38bdf8',
      },
    },
  },
  plugins: [],
};

export default config;
