module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        customRed:{
          middleDark: '#A4161A',
          dark: '#660708',
          middle: '#BA181B',
          light: '#E5383B',
        },
        customBlack: {
          light: '#161A1D',
          DEFAULT: '#0B090A',
          dark: "rgba(0, 0, 0, 0.9)",

        },
        customWhite:{
          middleDark: '#D3D3D3',
          dark: '#B1A7A6',
          middle: '#F5F3F4',
          light: '#FFFFFF',
        },
      },
      gridTemplateColumns: {
        'dynamic': 'repeat(var(--cols), minmax(0, 1fr))',
      },
      gridTemplateRows: {
        'dynamic': 'repeat(var(--rows), minmax(0, 1fr))',
      },
      boxShadow: {
        'custom-red': '0 4px 6px -1px rgba(255, 0, 0, 0.5), 0 2px 4px -1px rgba(255, 0, 0, 0.3)',
        'custom-blue': '0 4px 6px -1px rgba(0, 0, 255, 0.5), 0 2px 4px -1px rgba(0, 0, 255, 0.3)',
        'custom-white': '0 10px 20px -1px rgba(255, 255, 255, 0.7), 0 2px 4px -1px rgba(255, 255, 255, 0.5)',
      },

    },
  },
  plugins: [function ({ addUtilities }) {
    addUtilities({
      '.hide-scrollbar': {
        'scrollbar-width': 'none', /* Firefox */
        '&::-webkit-scrollbar': {
          display: 'none', /* Chrome, Safari, Edge */
        },
      },
    });
  },],
};