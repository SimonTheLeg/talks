import { createHash } from 'node:crypto'
import { optimize } from 'svgo'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'
import { defineConfig } from 'vite'

/**
 * Makes an SVG straight out of a design tool safe to use as an inline icon:
 *
 * - moves colours from the embedded <style> block onto the shapes themselves
 *   (Vue drops <style> tags inside components, which would turn the logo black)
 * - removes the fixed width/height so the icon scales with the text around it
 * - gives ids (gradients, clip paths) a per-file prefix, so two logos on the
 *   same slide cannot pick up each other's gradients
 * - writes gradient fills as plain attributes (fill="url(#id)"). Only in that
 *   form does the icon plugin give every use of a logo its own ids. Without
 *   it, a logo used on two slides loses its gradients (turns grey) on the
 *   second one whenever the first slide is hidden.
 */
function cleanSvg(svg: string) {
  const prefix = `i${createHash('sha1').update(svg).digest('hex').slice(0, 6)}`
  return optimize(svg, {
    plugins: [
      { name: 'preset-default', params: { overrides: { inlineStyles: { onlyMatchedOnce: false } } } },
      'removeDimensions',
      { name: 'prefixIds', params: { prefix, delim: '-' } },
      'convertStyleToAttrs',
    ],
  }).data
}

export default defineConfig({
  slidev: {
    icons: {
      // Every SVG in assets/icons/ becomes an icon component named after the
      // file: assets/icons/kcp.svg -> <logo-kcp />
      customCollections: {
        logo: FileSystemIconLoader('./assets/icons', cleanSvg),
      },
    },
  },
})
