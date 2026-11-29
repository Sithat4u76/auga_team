<script setup>
defineProps({ size: { type: Number, default: 30 } })
</script>
<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    class="brand-mark"
  >
    <g stroke="currentColor" stroke-width="2.8" stroke-linecap="round">
      <path d="M20 3v34M3 20h34M8 8l24 24M8 32L32 8" />
      <path
        d="M13.5 4.3l13 31.4M4.3 13.5l31.4 13M4.3 26.5l31.4-13M13.5 35.7l13-31.4"
        opacity=".65"
      />
    </g>
    <circle cx="20" cy="20" r="5" fill="currentColor" />
  </svg>
</template>
