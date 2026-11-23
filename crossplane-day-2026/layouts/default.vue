<!--
  Standard content slide.

  # Title
  ## Optional one-line subtitle

  - content

  Add `valign: center` to the frontmatter to centre everything below the title
  on the slide's height (useful for diagrams).
-->
<script setup lang="ts">
defineProps<{ valign?: 'top' | 'center' }>()
</script>

<template>
  <div class="slidev-layout default" :class="{ 'valign-center': valign === 'center' }">
    <SlideChrome />
    <slot />
  </div>
</template>
