/** @type {import('tailwindcss').Config} */


export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // custom names you can use in Tailwind classes
        google: ['"Work Sans"', 'sans-serif'],
        libertinus: ['"Libertinus"', 'serif'],
        poppins:['"Poppins','serif'],
        volkhov:['"Volkhov"','serif'],
        opensans:['"Open Sans"','serif']
      },
      colors:
      {
        navcol:['"#212832"'],
      },
    },
  },
  plugins: [
    
  ],
}
