
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}', // For Next.js App Router
        './pages/**/*.{js,ts,jsx,tsx,mdx}', // For Next.js Pages Router
        './components/**/*.{js,ts,jsx,tsx,mdx}', // Common components directory
        // You might also include other directories if you have them, e.g.:
        // './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#10B981',
                secondary: '#F59E0B',
                dark: '#1F2937',
                light: '#F9FAFB',
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                body: ['Poppins', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out forwards',
                'slide-up': 'slideUp 0.5s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [
        // Add any Tailwind CSS plugins you are using here.
        // require('@tailwindcss/typography'),
        // require('daisyui'),
    ],
};

