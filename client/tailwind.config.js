/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // include your React components
  ],
  theme: {
    extend: {
      keyframes: {
        bounceFast: {
          '0%, 100%': { transform: 'translateY(-25%)', animationTimingFunction: 'cubic-bezier(0.8,0,1,1)' },
          '50%': { transform: 'none', animationTimingFunction: 'cubic-bezier(0,0,0.2,1)' },
        },
      },
      animation: {
        bounceFast2: 'bounceFast 1.5s infinite ease-in-out',
      },
    },
  },
  plugins: [],
}
