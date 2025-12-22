import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Additional theme extensions can be added here if needed
      // The main theme is defined in globals.css using @theme inline
      screens: {
        'xs': '475px',
        // sm, md, lg, xl, 2xl are already defined by default
      },
    },
  },
  plugins: [],
}

export default config