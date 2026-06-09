const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        kufam: ['Kufam', ...defaultTheme.fontFamily.sans],
        roboto: ['Roboto', ...defaultTheme.fontFamily.sans],
      },
      boxShadow: {
        card: '0px 0px 6px 1px #00000040',
        tag: '0px 10px 40px 0px #00000008',
      },
    },
    colors: {
      primary: '#14C0DC',
      secondary: '#FF6054',
      dark: '#333333',
      text: '#404041',
      textMuted: '#828282',
      lightGray: '#FCFCFF',
      gray: '#F2F2F2',
      line: '#C4C4C4',
      white: '#FFFFFF',
      black: '#000000',
      transparent: 'transparent',
      orange: '#F2994A',
    },
    screens: {
      xs: '375px',
      ...defaultTheme.screens,
    },
  },
  plugins: [],
};
