/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fire: '#C0392B',
        ember: '#E67E22',
        coal: '#1A1A1A',
        charcoal: '#2C2C2C',
        ash: '#3D3D3D',
        cream: '#F5F0E8',
        gold: '#F39C12',
        smoke: '#6B6B6B',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        accent: ['Oswald', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'pulse-glow': 'pulseGlow 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 8px #C0392B' },
          '50%': { boxShadow: '0 0 20px #C0392B, 0 0 40px #E67E22' },
        },
      },
    },
  },
  plugins: [],
}
