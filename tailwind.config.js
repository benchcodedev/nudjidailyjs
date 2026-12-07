import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Nudji Official (@nudjidaily) Palette
        'brand-950': '#261109',
        'brand-900': '#3D1C10',
        'brand-800': '#582917',
        'brand-700': '#7D3B22',
        terracotta: {
          DEFAULT: '#E56A36',
          dark: '#CC5523',
          soft: '#FBE5D8',
        },
        apricot: {
          DEFAULT: '#F7B452',
          hover: '#EE9F36',
          soft: '#FCE6C2',
        },
        cream: {
          DEFAULT: '#FBF5EC',
          light: '#FFFDF9',
          dark: '#F1E4D3',
        },
        ink: '#261109',
        taro: {
          DEFAULT: '#8B5FA0',
          soft: '#F1E6F6',
        },
        hojicha: {
          DEFAULT: '#8F6A38',
          soft: '#F2E7D3',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        brand: ['"Nunito"', '"DM Sans"', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: {
        nudji: '1240px',
      },
      boxShadow: {
        'nudji-card': '0 10px 30px -14px rgba(61, 28, 16, 0.12)',
        'nudji-card-hover': '0 20px 42px -16px rgba(61, 28, 16, 0.18)',
        'nudji-soft': '0 4px 18px -6px rgba(61, 28, 16, 0.09)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [typography],
};
