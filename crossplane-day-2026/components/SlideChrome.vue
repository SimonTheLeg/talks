<!-- Gradient bar on top, cube mark bottom-left, page number bottom-right. -->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import cube from '../assets/kcp-cube.png'

const { $page } = useSlideContext()
</script>

<template>
  <div class="deck-bar" />
  <img class="deck-mark" :src="cube" alt="">
  <div class="deck-page">
    {{ $page }}
  </div>
</template>
