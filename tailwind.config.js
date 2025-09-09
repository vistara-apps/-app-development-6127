/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 30% 95%)',
        accent: 'hsl(140 60% 50%)',
        primary: 'hsl(210 40% 45%)',
        surface: 'hsl(210 30% 98%)',
        'text-primary': 'hsl(210 30% 15%)',
        'text-secondary': 'hsl(210 30% 40%)',
        dark: {
          bg: 'hsl(240 21% 15%)',
          surface: 'hsl(240 19% 20%)',
          card: 'hsl(240 17% 25%)',
          text: 'hsl(0 0% 95%)',
          muted: 'hsl(240 5% 64%)',
        }
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
      },
      spacing: {
        lg: '20px',
        md: '12px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(210, 30%, 15%, 0.1)',
        'dark-card': '0 4px 12px hsla(240, 30%, 5%, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}