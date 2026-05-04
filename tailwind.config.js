/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0B0F',
          900: '#111117',
          800: '#1F1F2A',
          500: '#6B7280',
          400: '#A1A1AA',
        },
        accent: '#4F7CFF',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(79, 124, 255, 0.12)',
        soft: '0 18px 60px rgba(0, 0, 0, 0.28)',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'Liberation Mono',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
