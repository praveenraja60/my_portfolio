/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neon red — primary accent
        ember: {
          50: '#fff1f3',
          100: '#ffd6dc',
          200: '#ffadba',
          300: '#ff6b80',
          400: '#ff3355',
          500: '#ff1744',
          600: '#e1062e',
          700: '#b00020',
          800: '#6e0014',
          900: '#3a000a',
        },
        // Cerulean blue — secondary accent
        cobalt: {
          50: '#e8f8ff',
          100: '#c5eeff',
          200: '#8fddff',
          300: '#4ec8ff',
          400: '#1aadf0',
          500: '#00a0e3',
          600: '#007ba7',
          700: '#005f82',
          800: '#043e56',
          900: '#021f2c',
        },
        // Cool light surfaces (About)
        cream: {
          DEFAULT: '#ffffff',
          soft: '#fafafa',
          deep: '#f3f3f3',
        },
        // Soft navy-tinted mid surfaces (Experience)
        sand: {
          DEFAULT: '#dbe5f4',
          soft: '#eaf0f9',
          deep: '#c8d5e9',
        },
        // Midnight navy — dark surfaces / text
        charcoal: {
          DEFAULT: '#050505',
          soft: '#0c0c0e',
          mute: '#525252',
          mist: '#a3a3a3',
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
