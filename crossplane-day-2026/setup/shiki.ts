import { defineShikiSetup } from '@slidev/types'

// Code blocks are always dark (VS Code Dark+), also on the light slides.
export default defineShikiSetup(() => {
  return {
    themes: {
      dark: 'dark-plus',
      light: 'dark-plus',
    },
  }
})
