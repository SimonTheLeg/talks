<!--
  An arrow for flexbox diagrams. It has no coordinates: put it between two
  elements in a `flex` row and it stretches to fill the space between them.

  <FlowArrow />                      a ──▶ b
  <FlowArrow type="both" />          a ◀─▶ b
  <FlowArrow type="merge" />         two rows on the left joining into one target
  <FlowArrow color="#4d73ae" />      any CSS colour
  <FlowArrow type="merge" color="#4d73ae" bottom-color="#3f6b2a" />
-->
<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'right' | 'both' | 'merge'
  color?: string
  bottomColor?: string
}>(), { type: 'right' })
</script>

<template>
  <div class="flow-arrow" :class="`flow-arrow-${type}`" :style="color && type !== 'merge' ? { color } : undefined">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <template v-if="type === 'merge'">
        <path d="M0 22 C55 22 45 50 100 50" :style="color ? { stroke: color } : undefined" />
        <path d="M0 78 C55 78 45 50 100 50" :style="(bottomColor || color) ? { stroke: bottomColor || color } : undefined" />
      </template>
      <path v-else d="M0 50 H100" />
    </svg>
    <i class="flow-arrow-head flow-arrow-head-end" />
    <i v-if="type === 'both'" class="flow-arrow-head flow-arrow-head-start" />
  </div>
</template>

<style scoped>
.flow-arrow {
  position: relative;
  flex: 1 1 0;
  align-self: stretch;
  min-width: 44px;
  min-height: 16px;
  color: var(--deck-text);
}

svg {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 9px; /* room for the arrow head */
  width: calc(100% - 9px);
  height: 100%;
  overflow: visible;
}

.flow-arrow-both svg {
  left: 9px;
  width: calc(100% - 18px);
}

path {
  fill: none;
  stroke: currentColor;
  stroke-width: 2px;
  vector-effect: non-scaling-stroke; /* keeps the line 2px however far it stretches */
}

.flow-arrow-head {
  position: absolute;
  top: 50%;
  width: 11px;
  height: 12px;
  margin-top: -6px;
  background: currentColor;
}

.flow-arrow-head-end {
  right: 0;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
}

.flow-arrow-head-start {
  left: 0;
  clip-path: polygon(100% 0, 0 50%, 100% 100%);
}
</style>
