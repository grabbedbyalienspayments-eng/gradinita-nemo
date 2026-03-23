/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'nemo-orange': '#FF6A35',
          'nemo-peach': '#FF8C5A',
          'nemo-yellow': '#FFBE3D',
          'nemo-cream': '#FFF8F0',
          'nemo-warm': '#FFF4E8',
          'nemo-sand': '#F5E3CC',
          'nemo-green': '#5BAD6B',
          'nemo-dark': '#2D2424',
          'nemo-text': '#3D3030',
          'nemo-muted': '#8A7070',
          'nemo-sea': '#EEF9F8',
          'nemo-foam': '#C5EBE9',
          'nemo-teal': '#4ECDC4',
        },
        fontFamily: {
          nunito: ['Nunito', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }