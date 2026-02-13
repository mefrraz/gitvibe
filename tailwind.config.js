/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // GitVibe Dark Mode Palette
        obsidian: {
          DEFAULT: '#000000',
          50: '#1a1a1a',
          100: '#171717',
          200: '#1f1f1f',
          300: '#2a2a2a',
          400: '#3d3d3d',
          500: '#525252',
        },
        slate: {
          // Muted slate accents
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        // Surgical precision highlights
        highlight: {
          white: '#ffffff',
          indigo: '#818cf8',
          'indigo-hover': '#6366f1',
        },
      },
      fontFamily: {
        // Premium Sans-Serif typography
        sans: ['Geist', 'Inter', 'SF Pro', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Bento-grid card style
        bento: '12px',
      },
      boxShadow: {
        // Border beam / inner glow effects
        'beam': '0 0 20px rgba(255, 255, 255, 0.05)',
        'inner-glow': 'inset 0 0 20px rgba(255, 255, 255, 0.03)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'skeleton': 'skeleton 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        skeleton: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
