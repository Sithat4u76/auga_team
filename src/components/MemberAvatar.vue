<script setup>
import { computed } from 'vue'
const props = defineProps({ member: { type: Object, required: true }, large: Boolean })
const uid = computed(() => `avatar-${props.member.id}-${props.large ? 'large' : 'card'}`)
const petals = Array.from({ length: 8 }, (_, i) => i * 45)
const starPoints = computed(() =>
  Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12 - Math.PI / 2
    const r = i % 2 === 0 ? 94 : 47
    return `${200 + Math.cos(a) * r},${153 + Math.sin(a) * r}`
  }).join(' ')
)
</script>
<template>
  <div
    class="member-artwork"
    :style="{ '--member-color': member.color, '--member-rgb': member.rgb }"
  >
    <svg viewBox="0 0 400 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient
          :id="`${uid}-metal`"
          x1="120"
          y1="60"
          x2="285"
          y2="246"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#fff" />
          <stop offset=".18" :stop-color="member.color" />
          <stop offset=".42" stop-color="#212235" />
          <stop offset=".57" :stop-color="member.color" />
          <stop offset=".77" stop-color="#282937" />
          <stop offset="1" :stop-color="member.color" />
        </linearGradient>
        <linearGradient
          :id="`${uid}-face`"
          x1="120"
          y1="80"
          x2="260"
          y2="250"
          gradientUnits="userSpaceOnUse"
        >
          <stop :stop-color="member.color" stop-opacity=".8" />
          <stop offset="1" stop-color="#161b30" />
        </linearGradient>
        <radialGradient :id="`${uid}-glow`">
          <stop :stop-color="member.color" stop-opacity=".18" />
          <stop offset="1" :stop-color="member.color" stop-opacity="0" />
        </radialGradient>
        <filter :id="`${uid}-shadow`" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".5" />
        </filter>
      </defs>
      <path
        d="M0 250H400M0 200H400M0 150H400M0 100H400M0 50H400M50 0V300M100 0V300M150 0V300M200 0V300M250 0V300M300 0V300M350 0V300"
        stroke="currentColor"
        opacity=".035"
      />
      <ellipse cx="200" cy="150" rx="170" ry="146" :fill="`url(#${uid}-glow)`" />
      <ellipse cx="200" cy="253" rx="80" ry="10" :fill="member.color" opacity=".055" />
      <g class="member-sculpture" :filter="`url(#${uid}-shadow)`">
        <g v-if="member.shape === 'orbit'">
          <ellipse
            cx="200"
            cy="151"
            rx="96"
            ry="62"
            transform="rotate(-40 200 151)"
            :stroke="`url(#${uid}-metal)`"
            stroke-width="30"
          />
          <ellipse
            cx="200"
            cy="151"
            rx="96"
            ry="62"
            transform="rotate(40 200 151)"
            :stroke="`url(#${uid}-metal)`"
            stroke-width="24"
          />
          <circle cx="200" cy="151" r="25" :fill="`url(#${uid}-metal)`" />
          <ellipse
            cx="200"
            cy="151"
            rx="129"
            ry="32"
            transform="rotate(-15 200 151)"
            :stroke="member.color"
            stroke-opacity=".4"
            stroke-width=".7"
          />
        </g>
        <g v-else-if="member.shape === 'flower'">
          <ellipse
            v-for="angle in petals"
            :key="angle"
            cx="200"
            cy="108"
            rx="29"
            ry="62"
            :transform="`rotate(${angle} 200 153)`"
            :fill="`url(#${uid}-metal)`"
            :stroke="member.color"
            stroke-opacity=".25"
          />
          <circle cx="200" cy="153" r="34" :fill="`url(#${uid}-metal)`" />
          <circle cx="200" cy="153" r="13" fill="#22132e" />
        </g>
        <g v-else-if="member.shape === 'cube'">
          <path
            d="M200 52L289 103V206L200 257L111 206V103Z"
            :fill="`url(#${uid}-face)`"
            :stroke="member.color"
            stroke-opacity=".7"
          />
          <path d="M200 52L289 103L200 155L111 103Z" :fill="`url(#${uid}-metal)`" />
          <path d="M200 155L289 103V206L200 257Z" fill="#45356d" />
          <path
            d="M200 155V257M111 103L200 155L289 103"
            :stroke="member.color"
            stroke-width="1.5"
          />
          <path
            d="M200 83L262 119V191L200 227L138 191V119Z"
            :stroke="member.color"
            stroke-opacity=".3"
          />
          <path
            d="M200 83V155M138 191L200 155L262 191"
            :stroke="member.color"
            stroke-opacity=".3"
          />
        </g>
        <g v-else-if="member.shape === 'diamond'">
          <path
            d="M200 43L281 133L200 263L119 133Z"
            :fill="`url(#${uid}-metal)`"
            :stroke="member.color"
          />
          <path d="M200 43V263L160 133Z" fill="#162f2b" opacity=".8" />
          <path d="M200 43L241 133L200 263" :fill="member.color" fill-opacity=".3" />
          <path d="M119 133H281M160 133H241" :stroke="member.color" />
          <ellipse
            cx="200"
            cy="155"
            rx="121"
            ry="34"
            transform="rotate(-20 200 155)"
            :stroke="member.color"
            stroke-opacity=".5"
          />
        </g>
        <g v-else>
          <polygon
            :points="starPoints"
            :fill="`url(#${uid}-metal)`"
            :stroke="member.color"
            stroke-opacity=".6"
          />
          <polygon
            :points="starPoints"
            transform="translate(54 41) scale(.73)"
            fill="#57362b"
            stroke="#ffdab7"
            stroke-opacity=".4"
          />
          <circle cx="200" cy="153" r="31" :fill="`url(#${uid}-metal)`" />
          <circle cx="200" cy="153" r="14" fill="#271e1a" />
        </g>
      </g>
      <path
        d="M22 28V20H30M370 20H378V28M22 272V280H30M370 280H378V272"
        :stroke="member.color"
        stroke-opacity=".3"
      />
      <circle cx="331" cy="65" r="3" :fill="member.color" opacity=".8" />
      <path d="M62 221h8m-4-4v8" :stroke="member.color" stroke-opacity=".7" />
      <text x="25" y="260" fill="currentColor" opacity=".3" font-size="7" font-family="monospace">
        FORM_0{{ member.number }} / UNIQUE BY NATURE
      </text>
    </svg>
  </div>
</template>
