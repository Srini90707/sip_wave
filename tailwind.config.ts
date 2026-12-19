import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aqua: {
          DEFAULT: '#0077B6',
          deep: '#0077B6',
          cyan: '#00B4D8',
          mint: '#90E0EF',
          light: '#F8FDFF',
          navy: '#03045E',
          ocean: '#02163A',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'aqua-gradient': 'linear-gradient(135deg, #00B4D8 0%, #0077B6 100%)',
        'ocean-gradient': 'linear-gradient(135deg, #02163A 0%, #03045E 50%, #0077B6 100%)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'wave-slow': 'wave 12s linear infinite',
        'marquee-slow': 'wave 38s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
