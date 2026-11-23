<!--
  Standard content slide.

  # Title
  ## Optional one-line subtitle

  - content

  Everything below the title is centred in the space under it. Add
  `valign: top` to the frontmatter to put it directly under the title instead.
-->
<script setup lang="ts">
defineProps<{ valign?: 'center' | 'top' }>()
</script>

<template>
  <div class="slidev-layout default" :class="{ 'valign-top': valign === 'top' }">
    <SlideChrome />
    <slot />
  </div>
</template>
