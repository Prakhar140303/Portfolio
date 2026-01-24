/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="night"]'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        sand: '#F5F8F6',
        ink: '#0E141B',
        pine: '#0A5C51',
        mint: '#69C6A1',
        mintGlow: '#B6F5DD',
        pebble: '#D9E3DF',
        charcoal: '#17212B',
        night: '#0B0F13',
        snow: '#FEFFFE',
      },
      fontFamily: {
        headline: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
      },
      borderRadius: {
        extra: '32px',
      },
      boxShadow: {
        card: '0 30px 80px rgba(15, 20, 27, 0.12)',
      },
    },
  },
  plugins: [],
}

