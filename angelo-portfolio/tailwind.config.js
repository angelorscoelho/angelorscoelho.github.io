/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
    "./src/**/*.{html,md}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(var(--primary-hue), 100%, 50%)',
        secondary: 'hsl(var(--secondary-hue), 100%, 50%)',
        background: 'hsl(0, 0%, 100%)',
        foreground: 'hsl(0, 0%, 0%)',
      },
      container: {
        center: true,
        padding: '2rem',
        screens: {
          '2xl': '1400px',
        },
      },
      fontSize: {
        'display-1': '6rem',
        'display-2': '4rem',
        'display-3': '3rem',
        'display-4': '2.5rem',
      },
      spacing: {
        '8': '2rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
      }
    },
    fontFamily: {
      sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      mono: ['Courier New', 'Courier', 'Monaco', 'Consolas', 'Lucida Console', 'monospace'],
    },
  },
  plugins: [
    require('@tailwind/typography'),
    require('@tailwind/line-clamp'),
    require('@tailwind/forms')
  ],
}