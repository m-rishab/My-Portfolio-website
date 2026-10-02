/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Base canvas tokens via CSS variables for seamless theme switching
        canvas: {
          base: 'var(--bg-base)',
          surface: 'var(--bg-surface)',
          elevated: 'var(--bg-surface-elevated)',
          border: 'var(--border-subtle)',
        },
        content: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        brand: {
          from: 'var(--accent-from)',
          to: 'var(--accent-to)',
          iris: '#2f5ce8',
          violet: '#7c5af0',
        },
        // Backward-compatible tokens
        paper: {
          DEFAULT: '#f4f2ec',
          alt: '#eceade',
          card: '#fdfcf9',
        },
        charcoal: {
          DEFAULT: '#0e0d12',
          surface: '#141318',
          alt: '#1b1a22',
        },
        ink: '#191820',
        body: '#4c4a54',
        muted: '#7b7887',
        hairline: 'var(--border-subtle)',
        headline: '#f3f2ee',
        'muted-dark': '#a9a6b4',
        iris: {
          from: '#2f5ce8',
          to: '#7c5af0',
        },
        accent: {
          DEFAULT: '#2f5ce8',
          blue: '#2950c4',
          green: '#1f7c4e',
          violet: '#6647dd',
          amber: '#9c5c10',
          red: '#bf4545',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'Outfit', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'display': ['clamp(2.75rem, 8vw, 6.5rem)', { lineHeight: '0.94', letterSpacing: '-0.04em' }],
        'h1': ['clamp(2.0rem, 4.5vw, 3.75rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'h2': ['clamp(1.5rem, 3.0vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h3': ['clamp(1.15rem, 2.0vw, 1.45rem)', { lineHeight: '1.25', letterSpacing: '-0.015em' }],
        'lede': ['clamp(1.05rem, 1.4vw, 1.25rem)', { lineHeight: '1.6' }],
        'mono-sm': ['0.8125rem', { lineHeight: '1.4', letterSpacing: '0.08em' }],
        'mono-xs': ['0.72rem', { lineHeight: '1.4', letterSpacing: '0.12em' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '128': '32rem',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '14px',
        'xl': '18px',
        '2xl': '22px',
        '3xl': '28px',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'soft': '0 2px 8px -2px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 8px 24px -4px rgba(0, 0, 0, 0.12)',
        'card': '0 12px 36px -12px rgba(0, 0, 0, 0.45)',
        'card-light': '0 12px 32px -12px rgba(0, 0, 0, 0.07)',
        'glow-iris': '0 0 40px -10px rgba(47, 92, 232, 0.28)',
      },
      animation: {
        'gradient-shift': 'gradient-shift 8s ease infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'aurora-breathe': 'aurora-breathe 17s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'aurora-breathe': {
          '0%, 100%': { opacity: '0.06', transform: 'scale(1)' },
          '50%': { opacity: '0.17', transform: 'scale(1.15)' },
        },
      },
    },
  },
  plugins: [],
}
