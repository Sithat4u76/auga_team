<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.vue'
import ScrollProgress from './components/ScrollProgress.vue'
import LoadingScreen from './components/LoadingScreen.vue'
import HomeView from './views/HomeView.vue'
const ready = ref(false)
async function complete() {
  ready.value = true
  await nextTick()
  ScrollTrigger.refresh()
}
onMounted(() => {
  document.fonts.ready.then(() => ScrollTrigger.refresh())
})
</script>
<template>
  <a href="#main-content" class="skip-link">Skip to content</a>
  <ScrollProgress /><Navbar /><HomeView :ready="ready" /><LoadingScreen
    v-if="!ready"
    @complete="complete"
  />
</template>
