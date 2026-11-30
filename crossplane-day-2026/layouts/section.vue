<!--
  Section divider. Looks the same as `statement`, except that it shows no
  page number. To show the number on one section slide, add `pageNumber: true`
  to its frontmatter:

  ---
  layout: section
  pageNumber: true
  ---
-->
<script setup lang="ts">
withDefaults(defineProps<{ pageNumber?: boolean }>(), { pageNumber: false })
</script>

<template>
  <div class="slidev-layout section">
    <SlideChrome :page-number="pageNumber" />
    <slot />
  </div>
</template>
