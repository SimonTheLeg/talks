/**
 * Colour palette for diagrams and highlights: the three kcp logo colours,
 * three accents that go with them, and two greys.
 *
 * Each colour is available as
 *   - a utility class:   text-blue, bg-mist, border-pink, bg-blue/20 (20 % opacity)
 *   - a CSS variable:    var(--blue), e.g. <FlowArrow color="var(--blue)" />
 *
 * These replace the framework's own default shade of the same name. Numbered
 * shades (text-green-800, bg-slate-100, ...) are still the built-in ones.
 * All six colours stay distinguishable for red-green colour-blind viewers.
 * Swatches: see the "Colour Palette" slide in example.md.
 */
const palette = {
  blue: '#4f60ac', // kcp logo
  green: '#83c775', // kcp logo
  cyan: '#53c9eb', // kcp logo
  violet: '#9b7be9',
  pink: '#ce5686',
  orange: '#e2781f',
  slate: '#5b6678', // grey for lines and secondary labels
  mist: '#e8ecf1', // grey for box fills and backgrounds
}

export default {
  theme: {
    colors: Object.fromEntries(Object.entries(palette).map(([name, hex]) => [name, { DEFAULT: hex }])),
  },
  preflights: [
    { getCSS: () => `:root{${Object.entries(palette).map(([name, hex]) => `--${name}:${hex}`).join(';')}}` },
  ],
}
