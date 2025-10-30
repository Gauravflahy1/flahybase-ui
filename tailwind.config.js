/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/ui/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			textGray: '#818995',
  			btnPrimaryBg: '#3B8C27',
  			btnSecondaryBg: '#000000',
  			darkGreen: '#21750D',
  			white: '#FFFFFF',
  			greenPrimary: '#1ba78f',
  			lightBlack: '#1B2C3F',
  			lightGray: '#EDEEF1',
  			gray: '#EBF0F4',
  			textLight: '#717B87',
  			inputBorder: '#E4E9F4',
  			textRed: '#FF1A27',
  			lightGreen: '#EAF7F7',
  			dark: '#525E6F',
  			dark2: '#2D394B',
  			textPrimary: '#2CAEA6',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontSize: {
  			'13': '13px',
  			'25': '25px',
  			'35': '35px'
  		},
  		fontFamily: {
			 inter: ["var(--font-inter)", "sans-serif"],
  			montserrat: [
  				'Montserrat',
  				'sans-serif',
  			],
			 inter: ["Inter", "sans-serif"],
			proxima: ["proxima-nova", "sans-serif"],
  		},
  		padding: {
  			p10: '10px',
  			p15: '15px'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
