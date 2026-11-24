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

  For merge / converge, `top-at` and `bottom-at` say where the two lines begin,
  in percent of the arrow's height (default 22 and 78). Use them when the two
  things on the left are not evenly spread:
  <FlowArrow type="converge" :top-at="30" :bottom-at="86" />

  Text between the tags becomes a label: above the line for straight arrows,
  in the opening between the two curves for merge / converge.
  <FlowArrow type="merge">single pane<br>of glass</FlowArrow>
-->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  type?: 'right' | 'both' | 'merge' | 'converge'
  color?: string
  bottomColor?: string
  topAt?: number
  bottomAt?: number
}>(), { type: 'right', topAt: 22, bottomAt: 78 })

// converge: each line is drawn in its own half of the box (the lower one
// mirrored). This is where the line starts, as a fraction of that half.
function halfStart(half: 'top' | 'bottom') {
  const y = half === 'top' ? props.topAt * 2 : (100 - props.bottomAt) * 2
  return Math.min(Math.max(y, 0), 90) / 100
}
</script>

<template>
  <!-- Two separate arrows: the lower one is the upper one mirrored. -->
  <div v-if="type === 'converge'" class="flow-arrow flow-arrow-converge">
    <div
      v-for="half in (['top', 'bottom'] as const)" :key="half"
      class="flow-arrow-half" :class="`flow-arrow-half-${half}`"
      :style="{ color: half === 'top' ? color : (bottomColor || color), '--start': halfStart(half) }"
    >
      <div class="flow-arrow-stage">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 C50 0 58 40 100 100" />
        </svg>
        <i class="flow-arrow-tip" />
      </div>
    </div>
    <span v-if="$slots.default" class="flow-arrow-label"><slot /></span>
  </div>
  <div v-else class="flow-arrow" :class="`flow-arrow-${type}`" :style="color && type !== 'merge' ? { color } : undefined">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <template v-if="type === 'merge'">
        <path :d="`M0 ${topAt} C55 ${topAt} 45 50 100 50`" :style="color ? { stroke: color } : undefined" />
        <path :d="`M0 ${bottomAt} C55 ${bottomAt} 45 50 100 50`" :style="(bottomColor || color) ? { stroke: bottomColor || color } : undefined" />
      </template>
      <path v-else d="M0 50 H100" />
    </svg>
    <i class="flow-arrow-head flow-arrow-head-end" />
    <i v-if="type === 'both'" class="flow-arrow-head flow-arrow-head-start" />
    <span v-if="$slots.default" class="flow-arrow-label"><slot /></span>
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

/* --------------------------------------------------------------- label -- */

.flow-arrow-label {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(50% + 8px); /* straight arrows: just above the line */
  text-align: center;
  font-size: 0.8em;
  line-height: 1.25;
  color: var(--deck-text);
}

/* Two curves: the label sits in the opening between them. */
.flow-arrow-merge .flow-arrow-label,
.flow-arrow-converge .flow-arrow-label {
  right: 42%;
  top: 50%;
  bottom: auto;
  transform: translateY(-50%);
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
  --angle: atan2(calc((50cqh * (1 - var(--start)) - 8px) * 0.6), calc((100cqw - 9px) * 0.42));
  /* Each tip stops this far from the centre line: 2px, or more when the arrows
     come in so flat that the two tips would otherwise overlap. */
  --tip-gap: max(2px, calc(6px * cos(var(--angle)) - 11px * sin(var(--angle)) + 1px));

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

/* The stage spans exactly from where the line starts (top left) to where
   the tip begins (bottom right); the tip then reaches the target. */
.flow-arrow-stage {
  position: absolute;
  top: calc(var(--start) * 100%);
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
