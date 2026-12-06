/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        slatebg: '#0f172a',
        slatecard: '#1e293b',
        kmg: '#38bdf8',
        emg: '#f59e0b',
        ok: '#10b981',
        alert: '#f43f5e',
      },
    },
  },
  plugins: [],
}
