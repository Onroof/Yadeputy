/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontSize: {
				sm: '12x',
				DEFAULT: '16px',
				base: '16px',
				xl: '21px',
				'2xl': '28px',
				'3xl': '37px',
				'4xl': '50px',
			},
			screens: {
				sm: '480px',
				md: '768px',
				lg: '976px',
				xl: '1440px',
			},
			colors: {
				transparent: 'transparent',
				current: 'currentColor',
				base: '#fff',

				primary: {
					DEFAULT: '#0069B4',
					dark: '#134074'
				},
				'font-base': {
					base: '#333'
				},
				'font': {
					DEFAULT: '#333'
				},
				'ghost': {
					dark: '#797979',
					DEFAULT: '#f2f2f2',
					light: '#f2f2f2'
				}
			},
			fontFamily: {
				sans: ['Montserrat', 'sans-serif'],
				serif: ['serif'],
			},
		},
	},
	plugins: [],
};
