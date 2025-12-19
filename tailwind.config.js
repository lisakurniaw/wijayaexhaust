/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                "primary": "#06bcf9",
                "background-light": "#f5f8f8",
                "background-dark": "#0f1e23",
                "surface-dark": "#18282e",
            },
            fontFamily: {
                "display": ["Space Grotesk", "sans-serif"]
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            }
        },
    },
    plugins: [],
}
