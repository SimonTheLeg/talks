<!--
  Title slide: no gradient bar, no page number.

  ---
  layout: cover
  ---

  # Talk Title
  ## Subtitle
  Speaker Name

  Set `logos: false` in the frontmatter to hide the funding logos.
-->
<script setup lang="ts">
import cube from '../assets/kcp-cube.png'
import apeiro from '../assets/logo-apeiro.png'
import funding from '../assets/logo-funding.png'

withDefaults(defineProps<{ logos?: boolean }>(), { logos: true })
</script>

<template>
  <div class="slidev-layout cover">
    <img class="cover-cube" :src="cube" alt="">
    <div class="cover-content">
      <slot />
    </div>
    <div v-if="logos" class="cover-logos">
      <img :src="apeiro" alt="ApeiroRA">
      <img :src="funding" alt="Funded by the European Union – NextGenerationEU">
    </div>
  </div>
</template>
