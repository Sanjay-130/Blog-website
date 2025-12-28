import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        sports: {
          primary: '#1e40af', // energetic blue
          secondary: '#dc2626', // dynamic red
          accent: '#f59e0b', // vibrant orange
          dark: '#111827',
          light: '#f3f4f6',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'],
        heading: ['var(--font-oswald)', 'ui-sans-serif', 'system-ui'],
      }
    },
  },
  plugins: [],
}
export default config
