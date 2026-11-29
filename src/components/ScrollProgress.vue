<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
const progress = ref(0)
let ticking = false
function update() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const distance = document.documentElement.scrollHeight - window.innerHeight
    progress.value = distance > 0 ? window.scrollY / distance : 0
    ticking = false
  })
}
onMounted(() => {
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>
<template>
  <div class="scroll-progress" aria-hidden="true">
    <div :style="{ transform: `scaleX(${progress})` }"></div>
  </div>
</template>
