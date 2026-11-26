<!--
  A Kubernetes cluster in a diagram: a box with a dotted line and the
  Kubernetes logo on its top left corner (the middle of the logo sits exactly
  on the corner).

  <ClusterBox>anything</ClusterBox>
  <ClusterBox label="database provider cluster">anything</ClusterBox>
  <ClusterBox color="var(--orange)">anything</ClusterBox>   line colour (default: grey)
  <ClusterBox :logo-at="1">anything</ClusterBox>            the logo appears on click 1

  Another logo in place of the Kubernetes one:
  <ClusterBox label="kcp company a">
    <template #logo><logo-kcp /></template>
    anything
  </ClusterBox>

  Size, padding and the layout of the content are set with classes, as on any
  other element: <ClusterBox class="w-64 px-6 text-center">

  The box has no fill of its own, so arrows that reach into it stay visible.
  On anything but a white background, add class="bg-white" for a white box.
-->
<script setup lang="ts">
defineProps<{
  label?: string
  color?: string
  logoAt?: number | string
}>()
</script>

<template>
  <div class="cluster-box" :style="color ? { borderColor: color } : undefined">
    <div v-if="logoAt == null" class="cluster-box-logo">
      <slot name="logo">
        <carbon-logo-kubernetes />
      </slot>
    </div>
    <div v-else v-click="logoAt" class="cluster-box-logo">
      <slot name="logo">
        <carbon-logo-kubernetes />
      </slot>
    </div>
    <div v-if="label" class="cluster-box-label">
      {{ label }}
    </div>
    <slot />
  </div>
</template>

<style>
/* :where() keeps these defaults weak, so that classes put on the box
   (class="px-6 w-64") always win over them. */
:where(.cluster-box) {
  position: relative;
  padding: 8px 16px;
  border: 2px dotted var(--slate);
}

/* -1px: the middle of the 2px line, measured from its inner edge. */
.cluster-box-logo {
  position: absolute;
  left: -1px;
  top: -1px;
  display: flex; /* exactly as large as the logo inside */
  font-size: 30px;
  color: #326ce5;
  transform: translate(-50%, -50%);
  /* The wheel in the Kubernetes logo is a cut-out. A white disc behind the
     logo, a little smaller than it, keeps the dotted line from showing through. */
  background: radial-gradient(circle closest-side, #fff 72%, transparent 74%);
}

/* Indented a little, to keep clear of the logo. */
.cluster-box-label {
  padding-left: 8px;
  font-size: 14px;
  line-height: 20px;
}
</style>
