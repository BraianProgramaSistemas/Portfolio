import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#F4EFE6', dark: '#E9E1D2', shade: '#D9CFBD' },
        ink: { DEFAULT: '#111111', soft: '#3A3632', faded: '#6B645B' },
        editorial: { DEFAULT: '#D93829', dark: '#B32A1D', wash: '#F2C9C2' },
        cobalt: { DEFAULT: '#1D4ED8', wash: '#C9D5F5' },
        tape: '#E8DFC4',
      },
      fontFamily: {
        masthead: ['"Playfair Display"', 'Georgia', 'serif'],
        headline: ['Anton', 'Oswald', '"Arial Narrow"', 'sans-serif'],
        condensed: ['Oswald', '"Arial Narrow"', 'sans-serif'],
        body: ['Lora', 'Georgia', 'serif'],
        marker: ['"Permanent Marker"', 'cursive'],
        script: ['Caveat', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        print: '5px 5px 0 0 #111111',
        'print-sm': '3px 3px 0 0 #111111',
        stack: '5px 5px 0 -1px #F4EFE6, 5px 5px 0 0 #111111, 10px 10px 0 -1px #F4EFE6, 10px 10px 0 0 #111111',
      },
    },
  },
}
