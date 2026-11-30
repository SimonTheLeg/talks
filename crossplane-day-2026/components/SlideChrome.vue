<!--
  Gradient bar on top, cube mark bottom-left, page number bottom-right.

  <SlideChrome />                       with the page number
  <SlideChrome :page-number="false" />  without it
-->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import cube from '../assets/kcp-cube.png'

withDefaults(defineProps<{ pageNumber?: boolean }>(), { pageNumber: true })

const { $page } = useSlideContext()
</script>

<template>
  <div class="deck-bar" />
  <img class="deck-mark" :src="cube" alt="">
  <div v-if="pageNumber" class="deck-page">
    {{ $page }}
  </div>
</template>
