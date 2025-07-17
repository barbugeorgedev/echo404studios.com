import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    'bg-background',
    'bg-darkBg',
    'bg-surface',
    'bg-cardBg',
    'text-warmGray',
    'text-mutedPurple',
    'border-border',
    'border-mutedPurple'
  ],
  theme: {
    extend: {
      colors: {
        electricCyan: '#00F5FF',
        deepPurple: '#6B46C1',
        neonPink: '#FF006E',
        celestialBlue: '#4CC9F0',
        darkBg: '#0F0F23',
        cardBg: '#1A1A2E',
        mutedPurple: '#9D4EDD',
        warmGray: '#6C7293',
        emeraldAccent: '#10B981',
        background: '#0F0F23',
        surface: '#1A1A2E',
        border: '#6C7293',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(90deg, #00F5FF 0%, #6B46C1 100%)',
        'card-hover': 'linear-gradient(90deg, #FF006E 0%, #4CC9F0 100%)',
        'bg-accent': 'linear-gradient(135deg, #0F0F23 0%, #9D4EDD 100%)',
      },
      borderRadius: {
        card: '8px',
        modal: '16px',
        button: '24px',
      },
      fontFamily: {
        header: ['Inter', 'Nunito Sans', 'sans-serif'],
        body: ['system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config 