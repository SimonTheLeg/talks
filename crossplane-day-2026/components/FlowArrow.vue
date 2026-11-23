<!--
  An arrow for flexbox diagrams. It has no coordinates: put it between two
  elements in a `flex` row and it stretches to fill the space between them.

  <FlowArrow />                      a ──▶ b
  <FlowArrow type="both" />          a ◀─▶ b
  <FlowArrow type="merge" />         two rows on the left joining into one arrow
  <FlowArrow type="converge" />      two rows on the left, each with its own arrow;
                                     the two tips meet at the target
  <FlowArrow color="#4d73ae" />      any CSS colour
  <FlowArrow type="converge" color="var(--blue)" bottom-color="var(--green)" />
-->
<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'right' | 'both' | 'merge' | 'converge'
  color?: string
  bottomColor?: string
}>(), { type: 'right' })
</script>

<template>
  <!-- Two separate arrows: the lower one is the upper one mirrored. -->
  <div v-if="type === 'converge'" class="flow-arrow flow-arrow-converge">
    <div
      v-for="half in (['top', 'bottom'] as const)" :key="half"
      class="flow-arrow-half" :class="`flow-arrow-half-${half}`"
      :style="{ color: half === 'top' ? color : (bottomColor || color) }"
    >
      <div class="flow-arrow-stage">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 44 C50 44 58 66 100 100" />
        </svg>
        <i class="flow-arrow-tip" />
      </div>
    </div>
  </div>
  <div v-else class="flow-arrow" :class="`flow-arrow-${type}`" :style="color && type !== 'merge' ? { color } : undefined">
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

/* ------------------------------------------------------------ converge -- */

/*
 * The curves stretch with the box, so the angle at which they arrive depends
 * on the box's proportions. The container units (cqw / cqh) give the box size
 * to CSS, which then works out that angle and turns the arrow tips to match.
 */
.flow-arrow-converge {
  container-type: size;
}

.flow-arrow-half {
  --tip-gap: 2px; /* each tip stops this far from the centre line */
  --angle: atan2(calc((50cqh - 8px) * 0.34), calc((100cqw - 9px) * 0.42));

  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 50%;
}

.flow-arrow-half-bottom {
  top: auto;
  bottom: 0;
  transform: scaleY(-1);
}

/* The curve ends where the tip begins; the tip then reaches the target. */
.flow-arrow-stage {
  position: absolute;
  top: 0;
  left: 0;
  right: calc(10px * cos(var(--angle)));
  bottom: calc(10px * sin(var(--angle)) + var(--tip-gap));
}

.flow-arrow-stage svg {
  inset: 0;
  width: 100%;
  height: 100%;
}

.flow-arrow-tip {
  position: absolute;
  left: 100%;
  top: 100%;
  width: 11px;
  height: 12px;
  margin-top: -6px;
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
  transform-origin: 0 50%;
  transform: rotate(var(--angle)) translateX(-1px);
}
</style>
