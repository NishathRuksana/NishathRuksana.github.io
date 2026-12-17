/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.js'],
  theme: {
    extend: {
      colors: { night: '#0b141b', acc: 'var(--acc)', hot: 'var(--hot)', soft: 'var(--soft)', line: 'var(--line)', card: 'var(--card)', alt: 'var(--alt)' },
      fontFamily: { display: ['var(--font-display)', 'Inter', 'sans-serif'], sans: ['var(--font-body)', 'system-ui', 'sans-serif'] },
      maxWidth: { wrap: '1180px' },
    },
  },
  plugins: [],
};
