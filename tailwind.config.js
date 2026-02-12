/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./App.tsx"
    ],
    theme: {
        extend: {
            colors: {
                primary: '#fb518f',
                'primary-dark': '#d93a73',
                thistle: '#cdb4db',
                'pastel-petal': '#ffc8dd',
                'baby-pink': '#ffafcc',
                'icy-blue': '#bde0fe',
                'sky-blue': '#a2d2ff',
            },
            fontFamily: {
                display: ['Plus Jakarta Sans', 'sans-serif'],
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '3rem',
            }
        }
    },
    plugins: [],
}
