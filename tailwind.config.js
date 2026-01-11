/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    // If using `src` directory:
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    // CRITICAL: Include SampUI package components
    './node_modules/@pmgpathum/sampui/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  // Add sampui preset
  presets: [require('@pmgpathum/sampui/theme')],
  plugins: [],
}

