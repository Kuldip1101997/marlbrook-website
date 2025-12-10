/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        'custom-yellow': "#77B9FF",
        // 'custom-gray': "#B4C7E7",
        'custom-lightGray': "#E6E6E6",
        'dark-blue': '#0B4C90',
        'custom-darkBlue': '#2D7CCE',
        'custom-darkBlues': '#0B4C90',
        // 'custom-orange': '#FFCA42'
      },
    },
  },
  plugins: [],
};
