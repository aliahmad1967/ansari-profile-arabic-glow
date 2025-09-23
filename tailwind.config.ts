
import type { Config } from "tailwindcss";
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
        sans: ['Cairo', ...defaultTheme.fontFamily.sans], // Set Cairo as the default sans-serif font
				tajawal: ['Tajawal', 'sans-serif'], // This can be kept if needed for specific elements
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				ansari: {
					green: '#4CAF50',
					green2: '#2E7D32',
					green3: '#1B5E20',
					black: '#0D0D0D',
					darkgray: '#1A1A1A',
					lightgray: '#333333',
					white: '#FFFFFF',
					purple: '#8B5CF6',
					blue: '#0EA5E9',
					orange: '#F97316',
					gold: '#FFC107',
					teal: '#009688',
					cyan: '#00BCD4',
					pink: '#EC4899',
					red: '#EF4444',
					yellow: '#F59E0B'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				'fade-in': {
					'0%': {
						opacity: '0',
						transform: 'translateY(10px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0)'
					}
				},
				'fade-out': {
					'0%': {
						opacity: '1',
						transform: 'translateY(0)'
					},
					'100%': {
						opacity: '0',
						transform: 'translateY(10px)'
					}
				},
				'float': {
					'0%, 100%': {
						transform: 'translateY(0)'
					},
					'50%': {
						transform: 'translateY(-10px)'
					}
				},
				'pulse-light': {
					'0%, 100%': {
						opacity: 1
					},
					'50%': {
						opacity: 0.7
					}
				},
				'rotate-slow': {
					'0%': {
						transform: 'rotate(0deg)'
					},
					'100%': {
						transform: 'rotate(360deg)'
					}
				},
				'shimmer': {
					'0%': {
						backgroundPosition: '-1000px 0'
					},
					'100%': {
						backgroundPosition: '1000px 0'
					}
				},
				'color-change': {
					'0%': {
						color: '#4CAF50'
					},
					'33%': {
						color: '#0EA5E9'
					},
					'66%': {
						color: '#8B5CF6'
					},
					'100%': {
						color: '#4CAF50'
					}
				},
				'border-pulse': {
					'0%, 100%': {
						borderColor: 'rgba(76, 175, 80, 0.5)'
					},
					'50%': {
						borderColor: 'rgba(76, 175, 80, 1)'
					}
				},
				'bounce-subtle': {
					'0%, 100%': {
						transform: 'translateY(0)'
					},
					'50%': {
						transform: 'translateY(-5px)'
					}
				},
				'pan-background': {
					'0%': { backgroundPosition: '0% 50%' },
					'100%': { backgroundPosition: '100% 50%' }
				},
				'spin-3d': {
					'0%': { transform: 'rotateY(0deg)' },
					'100%': { transform: 'rotateY(360deg)' }
				},
				'border-flow': {
					'0%, 100%': {
						borderImage: 'linear-gradient(45deg, #4CAF50, #0EA5E9) 1'
					},
					'50%': {
						borderImage: 'linear-gradient(45deg, #8B5CF6, #EC4899) 1'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.5s ease-out',
				'fade-out': 'fade-out 0.5s ease-out',
				'float': 'float 3s ease-in-out infinite',
				'pulse-light': 'pulse-light 2s ease-in-out infinite',
				'rotate-slow': 'rotate-slow 8s linear infinite',
				'shimmer': 'shimmer 2s linear infinite',
				'color-change': 'color-change 8s infinite',
				'border-pulse': 'border-pulse 2s infinite',
				'bounce-subtle': 'bounce-subtle 2s infinite',
				'pan-background': 'pan-background 15s infinite alternate linear',
				'spin-3d': 'spin-3d 8s infinite linear',
				'border-flow': 'border-flow 4s infinite'
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
				'hero-pattern': "url('/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png')",
				'dots-pattern': 'radial-gradient(circle, #333333 1px, transparent 1px)',
				'circuit-pattern': "url('/lovable-uploads/7b41069f-bc7e-451d-8c14-d82cb85687cf.png')",
				'multi-color-gradient': 'linear-gradient(45deg, #4CAF50, #0EA5E9, #8B5CF6, #EC4899, #F97316)',
				'rainbow-gradient': 'linear-gradient(to right, #4CAF50, #FFC107, #F97316, #EF4444, #EC4899, #8B5CF6, #0EA5E9)',
				'neon-gradient': 'linear-gradient(to right, rgba(76, 175, 80, 0.8), rgba(14, 165, 233, 0.8))',
				'glow-gradient': 'radial-gradient(circle at center, rgba(76, 175, 80, 0.8) 0%, transparent 70%)',
				'mesh-gradient': 'linear-gradient(45deg, rgba(76, 175, 80, 0.1) 25%, transparent 25%, transparent 50%, rgba(14, 165, 233, 0.1) 50%, rgba(14, 165, 233, 0.1) 75%, transparent 75%, transparent)'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
