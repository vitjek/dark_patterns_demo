/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './script.js'],
  theme: {
    extend: {
      colors: {
        lab: {
          background: '#FBFBFB',
          grid: '#E5E5E5',
          border: '#D1D1D1',
          blue: '#007AFF',
          warning: '#FF4500'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        card: '0 16px 40px rgb(15 23 42 / 0.08)'
      }
    }
  },
  plugins: []
};
