import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sky: '#CFE8F7',
        cloud: '#FFFFFF',
        butter: '#FFE9A8',
        peach: '#FFC9B3',
        mint: '#BFE3CF',
        honey: '#8B5E3C',
        navy: '#33466B',
      },
      fontFamily: {
        display: ['"Fredoka"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', '"Noto Sans Devanagari"', 'cursive'],
      },
    },
  },
  plugins: [],
};

export default config;
