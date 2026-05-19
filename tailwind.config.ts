import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // surfaces
        paper:  '#F5EFE6',
        bone:   '#FAF7F2',
        chalk:  '#EFE7DA',
        shell:  '#F1EAE2',
        mist:   '#E8EDE6',
        // text — near-black warm ink
        ink:    '#1C1B19',
        // grounded pastels
        sage:   '#B8C3A6',
        moss:   '#6B7B5A',
        bloom:  '#E5C8C3',
        sky:    '#BDD0D6',
        amber:  '#C9A56F',
      },
      fontFamily: {
        poppins: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        tightish: '-0.04em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee:       { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'marquee-rev': { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        rise:          { '0%': { transform: 'translateY(110%)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        fade:          { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        pulseSoft:     { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.4' } },
      },
      animation: {
        marquee:       'marquee 60s linear infinite',
        'marquee-rev': 'marquee-rev 60s linear infinite',
        rise:          'rise 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        fade:          'fade 0.9s ease forwards',
        pulseSoft:     'pulseSoft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
