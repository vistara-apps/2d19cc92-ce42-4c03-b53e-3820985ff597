/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 20% 98%)',
        text: 'hsl(210 10% 15%)',
        accent: 'hsl(130 70% 50%)',
        danger: 'hsl(0 70% 50%)',
        primary: 'hsl(210 100% 50%)',
        success: 'hsl(130 50% 50%)',
        surface: 'hsl(210 20% 100%)',
        warning: 'hsl(30 80% 50%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'sm': '0 2px 6px hsla(210, 10%, 15%, 0.08)',
        'card': '0 4px 12px hsla(210, 10%, 15%, 0.1)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
