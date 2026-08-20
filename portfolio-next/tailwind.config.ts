import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#ffffff',
        'bg-alt': '#f8fafc',
        'bg-mint': '#e6f4ea',
        'mint-accent': '#a7f3d0',
        brand: {
          DEFAULT: '#0f9f6e',
          hover: '#0d8a60',
          light: '#34d399',
          tint: '#e6f4ea',
        },
        ink: '#111827',
        'ink-muted': '#4b5563',
        'ink-dim': '#9ca3af',
        border: '#e5e7eb',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
        '3xl': '40px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 30px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.06)',
        btn: '0 4px 14px rgba(15, 159, 110, 0.3)',
      },
      maxWidth: { container: '1160px' },
    },
  },
  plugins: [],
};

export default config;
