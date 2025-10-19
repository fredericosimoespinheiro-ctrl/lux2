/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        muted: {
          DEFAULT: '#6b7280'
        }
      }
    },
  },
  plugins: [],
}
