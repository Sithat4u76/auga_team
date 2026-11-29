<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import BrandMark from './BrandMark.vue'
const emit = defineEmits(['complete'])
const progress = ref(0)
const done = ref(false)
let frame, timeout
onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const duration = reduced ? 150 : 950
  const start = performance.now()
  function tick(now) {
    progress.value = Math.min(100, Math.round(((now - start) / duration) * 100))
    if (progress.value < 100) frame = requestAnimationFrame(tick)
    else {
      done.value = true
      timeout = setTimeout(() => emit('complete'), reduced ? 0 : 300)
    }
  }
  frame = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(timeout)
})
</script>
<template>
  <div
    class="loading-screen"
    :class="{ 'is-done': done }"
    role="status"
    aria-label="Loading the SITAHT experience"
  >
    <div class="loading-brand">
      <BrandMark :size="44" /><span>SITAHT<sup>®</sup></span>
    </div>
    <div class="loading-bottom">
      <span class="mono">A collective of possibilities</span>
      <div class="loading-line"><span :style="{ width: progress + '%' }"></span></div>
      <span class="mono">{{ String(progress).padStart(3, '0') }}%</span>
    </div>
  </div>
</template>
