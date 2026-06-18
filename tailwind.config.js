/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        xs: '1rem',
        sm: '1rem',
        md: '2rem',
        lg: '3rem',
        xl: '4rem',
      },
    },
    extend: {
      colors: {
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        secondary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        accent: {
          success: '#a78bfa',
          warning: '#8b5cf6',
          info: '#3b82f6',    // Blue
          background: '#080808',
        },
        slate: {
          800: '#181818',
          850: '#151f32',
          900: '#111111',
          950: '#080808',
        }
      },
      fontFamily: {
        sans: ['"Inter"', '"Outfit"', 'system-ui', 'sans-serif'],
        tech: ['"Inter"', '"Outfit"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hero: ['"Times New Roman"', 'Times', 'serif'],
      },
      fontSize: {
        'xs': ['0.875rem', { lineHeight: '1.25rem' }],   // Increased from 0.75rem
        'sm': ['1rem', { lineHeight: '1.5rem' }],       // Increased from 0.875rem
        'base': ['1.125rem', { lineHeight: '1.75rem' }], // Increased from 1rem
        'lg': ['1.25rem', { lineHeight: '1.75rem' }],
        'xl': ['1.5rem', { lineHeight: '2rem' }],
        '2xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '3xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '4xl': ['3rem', { lineHeight: '1' }],
        '5xl': ['3.75rem', { lineHeight: '1' }],
      },
      maxWidth: {
        '5xl': '86rem',
        '6xl': '96rem',
        '7xl': '106rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'subtle-zoom': 'subtleZoom 20s infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        subtleZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        }
      },
      boxShadow: {
        'premium': '0 20px 50px rgba(0, 0, 0, 0.05)',
        'premium-hover': '0 30px 60px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 28px rgba(139, 92, 246, 0.40)',
        'lime-glow': '0 0 22px rgba(167, 139, 250, 0.28)',
        'luxury': '0 24px 80px rgba(0, 0, 0, 0.35)',
        'glass': '0 20px 70px rgba(0, 0, 0, 0.28)',
      }
    },
  },
  plugins: [],
}
