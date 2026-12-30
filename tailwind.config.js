/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          bg: '#050816',
          secondary: '#0A1024',
          surface: '#0F1733',
          cyan: '#38BDF8',
          blue: '#2563EB',
          violet: '#8B5CF6',
          text: '#F8FAFC',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 30px rgba(56, 189, 248, 0.25)',
        'glow-violet': '0 0 35px rgba(139, 92, 246, 0.28)',
        'glow-blue': '0 0 32px rgba(37, 99, 235, 0.32)',
      },
      backgroundImage: {
        'cosmic-radial':
          'radial-gradient(ellipse at 50% 0%, rgba(37, 99, 235, 0.16) 0%, rgba(5, 8, 22, 0) 65%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'orbit-spin': 'orbitSpin 42s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.04)' },
        },
        orbitSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};
