/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    bg: '#0a0a0f',
                    surface: '#12121c',
                    card: '#1a1a2e',
                    accent: '#00f3ff',
                    neon: '#bd00ff',
                    error: '#ff003c',
                    success: '#00ff66',
                    text: '#e0e0e0',
                    muted: '#8e8e9f'
                }
            },
            fontFamily: {
                mono: ['"Space Mono"', 'monospace'],
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'cyber-panel': '0 8px 32px rgba(0, 0, 0, 0.5)',
                'cyber-neon': '0 0 10px rgba(0, 243, 255, 0.3)',
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px rgba(0,243,255,0.2), 0 0 10px rgba(0,243,255,0.2)' },
                    '100%': { boxShadow: '0 0 10px rgba(0,243,255,0.5), 0 0 20px rgba(0,243,255,0.4), 0 0 30px rgba(189,0,255,0.3)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                }
            }
        },
    },
    plugins: [],
}
