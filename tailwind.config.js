/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#5d8a12',
          main: '#b6ff3c',
          light: '#d4ff85',
          mist: '#e9ffc4',
          glow: '#b6ff3c',
        },
        accent: {
          dark: '#a32a63',
          main: '#ff4fa3',
          light: '#ff8ec6',
          foil: '#ffd3e8',
        },
        violet: {
          soft: '#a48bff',
          main: '#7b5cff',
          deep: '#3b2a7a',
        },
        surface: {
          deep: '#06050c',
          dark: '#0d0b18',
          main: '#141226',
          light: '#1e1b35',
        },
        text: {
          dark: '#8b869c',
          main: '#ddd9ec',
          light: '#f2efff',
          white: '#ffffff',
        },
      },
      fontFamily: {
        title: ['"Outfit"', 'system-ui', 'sans-serif'],
        body: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'drift': 'drift 20s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'fade-up': 'fade-up 0.8s ease-out forwards',
        'wiggle': 'wiggle 2.4s ease-in-out infinite',
        'scan': 'scan 4s linear infinite',
        'marquee': 'marquee var(--duration, 40s) linear infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        'float-slower': 'float 10s ease-in-out infinite',
        'qr-scan': 'qr-scan 2.8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '100%': { transform: 'translate(-100px, 100vh) rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(calc(-100% - var(--gap, 1rem)))' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(600%)' },
        },
        'qr-scan': {
          '0%': { transform: 'translateY(0)', opacity: '0.2' },
          '50%': { opacity: '0.85' },
          '100%': { transform: 'translateY(210px)', opacity: '0.2' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
