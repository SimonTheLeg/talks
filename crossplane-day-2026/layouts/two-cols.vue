<!--
  Title top-left, text below it on the left, code / image / diagram on the
  right. Left text and right content are both vertically centred on the slide.

  ---
  layout: two-cols
  cols: 5fr 6fr   # optional, any grid-template-columns value
  valign: top     # optional, puts the left text directly under the title
  ---

  # Title

  - text

  ::right::

  ```go
  code
  ```
-->
<script setup lang="ts">
defineProps<{ cols?: string, valign?: 'center' | 'top' }>()
</script>

<template>
  <div class="slidev-layout two-cols" :style="cols ? { '--cols': cols } : undefined">
    <SlideChrome />
    <div class="col-left" :class="{ 'valign-top': valign === 'top' }">
      <slot />
    </div>
    <div class="col-right">
      <slot name="right" />
    </div>
  </div>
</template>
