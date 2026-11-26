<!--
  An arrow for flexbox diagrams. It has no coordinates: put it between two
  elements in a `flex` row and it stretches to fill the space between them.

  <FlowArrow />                      a ──▶ b
  <FlowArrow type="both" />          a ◀─▶ b
  <FlowArrow vertical />             the same two, top to bottom: put it between
  <FlowArrow vertical type="both" /> two elements that sit above each other
  <FlowArrow type="merge" />         two rows on the left joining into one arrow
  <FlowArrow type="converge" />      two rows on the left, each with its own arrow;
                                     the two tips meet at the target
  <FlowArrow type="diverge" />       one start on the left, splitting into two
                                     arrows that end at two rows on the right
  <FlowArrow color="#4d73ae" />      any CSS colour
  <FlowArrow type="converge" color="var(--blue)" bottom-color="var(--green)" />

  <FlowArrow type="fan" />           from one start at the top down to several
                                     ends at the bottom. `to` says where they
                                     are, in percent of the arrow's width
                                     (default: left edge, middle, right edge):
  <FlowArrow type="fan" :to="[0, 50, 100]" />

  For merge / converge, `top-at` and `bottom-at` say where the two lines begin,
  in percent of the arrow's height (default 22 and 78). Use them when the two
  things on the left are not evenly spread:
  <FlowArrow type="converge" :top-at="30" :bottom-at="86" />
  For diverge they say where the two arrows end, and `bend` says where the
  split is finished, in percent of the arrow's length (default 100): from
  there on the two arrows run straight.
  <FlowArrow type="diverge" :bend="40" />

  Every arrow points to the right. For one that points to the left, mirror it:
  <div class="flex flex-1 -scale-x-100"><FlowArrow /></div>

  Text between the tags becomes a label: above the line for straight arrows,
  in the opening between the two curves for merge / converge / diverge.
  <FlowArrow type="merge">single pane<br>of glass</FlowArrow>
-->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  type?: 'right' | 'both' | 'merge' | 'converge' | 'diverge' | 'fan'
  color?: string
  bottomColor?: string
  topAt?: number
  bottomAt?: number
  bend?: number
  vertical?: boolean
  to?: number[]
}>(), { type: 'right', topAt: 22, bottomAt: 78, bend: 100, to: () => [0, 50, 100] })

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
  <div v-else class="flow-arrow" :class="[`flow-arrow-${type}`, { 'flow-arrow-vertical': vertical || type === 'fan' }]" :style="color && type !== 'merge' ? { color } : undefined">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <template v-if="type === 'merge'">
        <path :d="`M0 ${topAt} C55 ${topAt} 45 50 100 50`" :style="color ? { stroke: color } : undefined" />
        <path :d="`M0 ${bottomAt} C55 ${bottomAt} 45 50 100 50`" :style="(bottomColor || color) ? { stroke: bottomColor || color } : undefined" />
      </template>
      <template v-else-if="type === 'diverge'">
        <path :d="`M0 50 C${bend / 2} 50 ${bend / 2} ${topAt} ${bend} ${topAt} H100`" />
        <path :d="`M0 50 C${bend / 2} 50 ${bend / 2} ${bottomAt} ${bend} ${bottomAt} H100`" :style="bottomColor ? { stroke: bottomColor } : undefined" />
      </template>
      <!-- fan: every line leaves the start going straight down and also
           arrives going straight down, so plain downward heads fit -->
      <template v-else-if="type === 'fan'">
        <path v-for="x in to" :key="x" :d="`M50 0 C50 55 ${x} 45 ${x} 100`" />
      </template>
      <path v-else :d="vertical ? 'M50 0 V100' : 'M0 50 H100'" />
    </svg>
    <!-- fan: one head at the end of each line -->
    <template v-if="type === 'fan'">
      <i v-for="x in to" :key="x" class="flow-arrow-head flow-arrow-head-end" :style="{ left: `${x}%` }" />
    </template>
    <!-- diverge: one head at the end of each of the two lines -->
    <template v-else-if="type === 'diverge'">
      <i class="flow-arrow-head flow-arrow-head-end" :style="{ top: `${topAt}%` }" />
      <i class="flow-arrow-head flow-arrow-head-end" :style="{ top: `${bottomAt}%`, background: bottomColor }" />
    </template>
    <i v-else class="flow-arrow-head flow-arrow-head-end" />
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

/* ------------------------------------------------------------ vertical -- */

/* Straight arrows turned by a quarter: the line runs down the middle and the
   head sits at the bottom (and at the top for type="both"). */
.flow-arrow-vertical {
  min-width: 16px;
  min-height: 44px;
}

.flow-arrow-vertical svg {
  top: 0;
  bottom: 9px; /* room for the arrow head */
  left: 0;
  right: 0;
  width: 100%;
  height: calc(100% - 9px);
}

.flow-arrow-vertical.flow-arrow-both svg {
  top: 9px;
  height: calc(100% - 18px);
}

.flow-arrow-vertical .flow-arrow-head {
  top: auto;
  left: 50%;
  right: auto;
  width: 12px;
  height: 11px;
  margin-top: 0;
  margin-left: -6px;
}

.flow-arrow-vertical .flow-arrow-head-end {
  bottom: 0;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

.flow-arrow-vertical .flow-arrow-head-start {
  top: 0;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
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

/* Vertical arrows: the label goes to the right of the line. */
.flow-arrow-vertical .flow-arrow-label {
  left: calc(50% + 12px);
  right: auto;
  top: 50%;
  bottom: auto;
  transform: translateY(-50%);
  text-align: left;
  white-space: nowrap;
}

/* diverge opens to the right, so its label goes on that side. */
.flow-arrow-diverge .flow-arrow-label {
  left: 42%;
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
