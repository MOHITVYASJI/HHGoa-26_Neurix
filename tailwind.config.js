/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hh: {
          // Refined palette — deeper greens with tropical atmosphere
          black: '#020806',
          dark: '#07130F',
          darker: '#040a07',
          card: '#0B1F17',
          'card-border': '#14382A',
          'card-border-bright': '#1E5A42',
          yellow: '#DFFF00',
          'yellow-dim': '#a8cc00',
          pink: '#FF1678',
          'pink-dim': '#cc1260',
          'pink-glow': '#FF167840',
          green: '#00e87b',
          cyan: '#18E8FF',
          orange: '#FF8A25',
          'neon-sunset': '#ff6b35',
          muted: '#5a7a6a',
          'muted-light': '#8aaa96',
          white: '#F7F7F0',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        script: ['Georgia', 'serif'],
      },
      fontSize: {
        'hero': ['clamp(3.2rem, 9vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.02em' }],
        'hero-sub': ['clamp(2rem, 5vw, 4.5rem)', { lineHeight: '0.95' }],
        'section': ['clamp(1.8rem, 4.5vw, 3.8rem)', { lineHeight: '1.05' }],
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-slow': 'marquee 50s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 3s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'spin-slow': 'spin 12s linear infinite',
        'glow-pulse': 'glowPulse 4s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px var(--glow-color, #DFFF00), 0 0 20px var(--glow-color, #DFFF0040)' },
          '50%': { boxShadow: '0 0 20px var(--glow-color, #DFFF00), 0 0 50px var(--glow-color, #DFFF0060)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      screens: {
        'xs': '360px',
        '3xl': '1920px',
      },
      boxShadow: {
        'neon-yellow': '0 0 10px #DFFF0040, 0 0 30px #DFFF0020, 0 0 60px #DFFF0010',
        'neon-pink': '0 0 10px #FF167840, 0 0 30px #FF167820',
        'neon-cyan': '0 0 10px #18E8FF40, 0 0 30px #18E8FF20',
        'card-glow': '0 4px 30px rgba(0,0,0,0.5), 0 0 1px #14382A',
      },
    },
  },
  plugins: [],
}
