tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#ff8000',
                'primary-dark': '#e67300',
                navy: {
                    900: '#0c1e21', /* UPDATED: Deep Teal/Navy */
                    800: '#1c2b3a',
                },
                'text-heading': '#0c1e21',
                'text-body': '#64748b',
            },
            fontFamily: {
                heading: ['Outfit', 'sans-serif'],
                body: ['Inter', 'sans-serif']
            },
            fontSize: {
                'sm': '1rem',
            },
            letterSpacing: {
                'tightest': '-0.04em',
            },
            borderRadius: {
                '3xl': '1.5rem',
                '4xl': '2rem',
            },
            boxShadow: {
                'soft': '0 20px 40px -10px rgba(0,0,0,0.03)',
                'soft-hover': '0 30px 60px -15px rgba(0,0,0,0.06)',
                'glow': '0 0 20px rgba(255, 128, 0, 0.15)',
            },
            opacity: {
                '15': '0.15',
            },
            animation: {
                'float': 'float 4s ease-in-out infinite',
                'bounce-slow': 'bounce 4s infinite',
                'scroll': 'scroll 30s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-15px)' },
                },
                scroll: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                }
            }
        },
        container: {
            center: true,
            padding: '1.25rem',
            screens: {
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
                '2xl': '1300px',
            },
        }
    }
}
