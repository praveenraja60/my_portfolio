/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm sunset peach
        ember: {
          50: '#fff6f0',
          100: '#ffe4d4',
          200: '#ffd0b5',
          300: '#f8b892',
          400: '#f4a27a',
          500: '#ee8d62',
          600: '#e07a52',
          700: '#c4623f',
          800: '#8d4630',
          900: '#5c2e20',
        },
        // Powder blue
        cobalt: {
          50: '#f4f9fc',
          100: '#e4f1f8',
          200: '#d3e7f4',
          300: '#b7d4ea',
          400: '#9ec6e2',
          500: '#7eb4d6',
          600: '#5e97bb',
          700: '#45789a',
          800: '#2f5874',
          900: '#1d3a4e',
        },
        // Soft lavender white
        cream: {
          DEFAULT: '#f7f4fb',
          soft: '#fbf9fd',
          deep: '#efeaf6',
        },
        // Soft navy-tinted mid surfaces (Experience)
        sand: {
          DEFAULT: '#dbe5f4',
          soft: '#eaf0f9',
          deep: '#c8d5e9',
        },
        // Midnight navy — dark surfaces / text
        charcoal: {
          DEFAULT: '#3c3452',
          soft: '#514868',
          mute: '#6d6580',
          mist: '#9a93aa',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      fontFamily: {
        display: [
          '"Bricolage Grotesque"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        sans: ['"Sora"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.04em',
        section: '0.18em',
      },
      fontSize: {
        'display-xl': [
          'clamp(3.25rem, 8vw, 6.5rem)',
          { lineHeight: '0.92', letterSpacing: '-0.04em', fontWeight: '800' },
        ],
        'display-lg': [
          'clamp(2.25rem, 4.5vw, 3.5rem)',
          { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' },
        ],
      },
    },
  },
  plugins: [],
};
