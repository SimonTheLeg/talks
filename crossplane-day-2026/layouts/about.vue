<!--
  Speaker introduction with a round photo on the right.

  ---
  layout: about
  ---

  # Name

  Role @ Company<br>
  Second line

  - [github.com/handle](https://github.com/handle)

  Closing remark in mono.

  The photo is assets/profile.jpg. To use a different one on a single slide,
  set `image:` in the frontmatter to a URL or a file in public/.
-->
<script setup lang="ts">
import profile from '../assets/profile.jpg'

defineProps<{ image?: string }>()
</script>

<template>
  <div class="slidev-layout about">
    <SlideChrome />
    <div class="about-text">
      <slot />
    </div>
    <img class="about-photo" :src="image || profile" alt="">
  </div>
</template>
