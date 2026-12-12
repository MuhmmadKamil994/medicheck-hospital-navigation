/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // MediCheck medical theme (final, approved 2026-12-12)
        // Existing class names kept so every page rethemes at once:
        // ink = deep medical blue, amber = teal primary, paper/sand/cream = white/mint.
        ink: {
          DEFAULT: '#0B4F6C',
          deep: '#083B52',
          slate: '#2A6B84',
        },
        amber: {
          DEFAULT: '#0E7C7B',
          bright: '#14A3A1',
          wash: '#E6F4F3',
          line: '#BFE3E0',
        },
        teal: {
          DEFAULT: '#0E7C7B',
          dark: '#0B4F6C',
          deep: '#083B52',
          bright: '#14A3A1',
        },
        mint: {
          DEFAULT: '#E6F4F3',
          light: '#F2FAF9',
        },
        paper: '#FFFFFF',
        sand: '#E6F4F3',
        cream: '#F2FAF9',
        line: '#D9E8E6',
        muted: '#4A6572',
        faint: '#5F7D8A',
        urgency: {
          red: '#D92D20',
          amber: '#B54708',
          green: '#067647',
        },
      },
      fontFamily: {
        // Headings use the same clean sans for a clinical look.
        serif: ['Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px rgba(11,79,108,.10)',
        page: '0 10px 44px rgba(11,79,108,.14)',
        lift: '0 14px 34px rgba(11,79,108,.16)',
      },
    },
  },
  plugins: [],
};
