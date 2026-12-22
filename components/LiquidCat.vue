<script setup lang="ts">
// Outlines in a 200x220 box. The cat's face sits at x 62-138, y 64-112, so keep that area inside.
const vessels = {
  jar: 'M58 16V40C58 54 26 58 26 88V188Q26 206 44 206H156Q174 206 174 188V88C174 58 142 54 142 40V16',
  hexagon: 'M100 12L186 61V159L100 208L14 159V61Z',
  coin: 'M100 16A94 94 0 1 1 100 204A94 94 0 1 1 100 16Z',
  brick: 'M20 56H42V34H86V56H114V34H158V56H180V206H20Z',
  crate: 'M24 60L4 34M24 60V198Q24 206 32 206H168Q176 206 176 198V60M176 60L196 34',
  card: 'M52 12H148Q162 12 162 26V194Q162 208 148 208H52Q38 208 38 194V26Q38 12 52 12Z',
}

defineProps<{ vessel: keyof typeof vessels }>()

const clipId = useId()
</script>

<template>
  <svg viewBox="-4 0 208 220" fill="none" aria-hidden="true" class="overflow-visible">
    <clipPath :id="clipId">
      <path :d="vessels[vessel]" />
    </clipPath>
    <path
      v-if="vessel === 'jar'"
      d="M160 124C166 90 129 72 129 36C129 4 142 -6 158 -6C192 -6 196 44 193 78C191 98 204 108 214 98"
      class="stroke-foreground"
      stroke-width="13"
      stroke-linecap="round"
    />
    <g :clip-path="`url(#${clipId})`">
      <path
        d="M-10 118H44C56 118 60 106 62 92L66 68Q68 61 74 66L90 81Q100 78 110 81L126 66Q132 61 134 68L138 92C140 106 144 118 156 118H210V230H-10Z"
        class="fill-foreground"
      />
    </g>
    <g class="eyes">
      <ellipse cx="83" cy="104" rx="9" ry="8" class="fill-eye" />
      <ellipse cx="117" cy="104" rx="9" ry="8" class="fill-eye" />
      <ellipse cx="83" cy="104" rx="2.5" ry="7" fill="#15181d" />
      <ellipse cx="117" cy="104" rx="2.5" ry="7" fill="#15181d" />
    </g>
    <path
      :d="vessels[vessel]"
      class="stroke-muted-foreground"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style scoped>
.eyes {
  transform-origin: 100px 104px;
}

@media (prefers-reduced-motion: no-preference) {
  .eyes {
    animation: blink 6s infinite;
  }
}

@keyframes blink {
  0%, 95%, 100% {
    transform: scaleY(1);
  }
  97.5% {
    transform: scaleY(0.08);
  }
}
</style>
