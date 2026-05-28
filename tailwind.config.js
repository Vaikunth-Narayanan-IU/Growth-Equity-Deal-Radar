/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#05070D',
        ink: '#070A12',
        panel: 'rgba(255,255,255,0.045)',
        stroke: 'rgba(255,255,255,0.10)',
        signal: '#60A5FA',
        emerald: '#10B981',
        premium: '#F5C542',
        danger: '#F87171',
        slate: '#94A3B8',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(96, 165, 250, 0.18)',
        panel: '0 18px 48px rgba(3, 7, 18, 0.46)',
        premium: '0 20px 60px rgba(245, 197, 66, 0.12)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top left, rgba(96, 165, 250, 0.24), transparent 26%), radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.16), transparent 22%), linear-gradient(135deg, rgba(255,255,255,0.08), transparent 58%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseLine: {
          '0%': { opacity: '0.18', transform: 'scaleX(0.94)' },
          '50%': { opacity: '0.45', transform: 'scaleX(1)' },
          '100%': { opacity: '0.18', transform: 'scaleX(0.94)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseLine: 'pulseLine 6s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
}
