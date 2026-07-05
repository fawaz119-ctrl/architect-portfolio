/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1B1A17',
        paper: '#EDEAE2',
        surface: '#F7F5F0',
        accent: '#2F4538',
        accent2: '#3F5C4A',
        line: '#C9C2B2',
        muted: '#8B8577',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Archivo"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
}
