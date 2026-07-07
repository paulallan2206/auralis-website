import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        indigo: { DEFAULT: '#4F46E5', 50: '#EEF2FF', 100: '#E0E7FF', 400: '#818CF8', 500: '#6366F1', 600: '#4F46E5', 700: '#4338CA', 900: '#312E81' },
        cyan: { DEFAULT: '#0686D4', 400: '#38BDF8', 500: '#0EA5E9', 600: '#0686D4' },
        violet: { DEFAULT: '#8B5CF6', 400: '#A78BFA', 500: '#8B5CF6', 600: '#7C3AED' },
        navy: { DEFAULT: '#0F172A', 50: '#F8FAFC', 100: '#F1F5F9', 200: '#E2E8F0', 300: '#CBD5E1', 400: '#94A3B8', 500: '#64748B', 600: '#475569', 700: '#334155', 800: '#1E293B', 900: '#0F172A' },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-auralis': 'linear-gradient(135deg, #4F46E5 0%, #0686D4 50%, #8B5CF6 100%)',
        'gradient-hero': 'radial-gradient(ellipse at top, #1e1b4b 0%, #0F172A 60%)',
        'gradient-card': 'linear-gradient(135deg, rgba(79,70,229,0.1) 0%, rgba(6,134,212,0.05) 100%)',
        'gradient-glow': 'radial-gradient(ellipse at center, rgba(79,70,229,0.15) 0%, transparent 70%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        glowPulse: { '0%, 100%': { opacity: '0.4' }, '50%': { opacity: '0.8' } },
        float: { '0%, 100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
      },
      boxShadow: {
        'glow-indigo': '0 0 40px rgba(79,70,229,0.3)',
        'glow-cyan': '0 0 40px rgba(6,134,212,0.3)',
        'card': '0 4px 24px rgba(15,23,42,0.12)',
        'card-hover': '0 8px 40px rgba(79,70,229,0.2)',
      },
    },
  },
  plugins: [],
}
export default config
