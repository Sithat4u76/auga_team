<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ArrowUpRight, ArrowUp, Heart } from 'lucide-vue-next'
import BrandMark from './BrandMark.vue'
import ThreeScene from './ThreeScene.vue'
import { members } from '../data/members'
import { scrollToSection } from '../composables/useScrollAnimation'
const emit = defineEmits(['member-select'])
const section = ref(null)
const sceneReady = ref(false)
let observer
onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      sceneReady.value = true
      observer.disconnect()
    },
    { rootMargin: '200px' }
  )
  observer.observe(section.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <section ref="section" id="together" class="finale-section" aria-labelledby="finale-title">
    <div class="finale-glow" aria-hidden="true"></div>
    <div v-if="sceneReady" class="finale-sculpture" aria-hidden="true">
      <ThreeScene variant="finale" />
    </div>
    <div class="finale-grid" data-parallax aria-hidden="true"></div>
    <div class="finale-orbit finale-orbit-one" aria-hidden="true"></div>
    <div class="finale-orbit finale-orbit-two" aria-hidden="true"></div>
    <div class="section-shell finale-content">
      <span class="mini-label mono" data-reveal
        ><BrandMark :size="17" /> THE NEXT CHAPTER IS OURS TO CREATE</span
      >
      <h2 id="finale-title" data-reveal>
        TOGETHER, WE<br />CREATE THE <span>FUTURE.</span
        ><ArrowUpRight class="finale-title-arrow" :size="63" :stroke-width="1.3" />
      </h2>
      <p data-reveal>Different talents. Shared vision. Endless possibilities.</p>
      <div class="finale-members" data-stagger>
        <button
          v-for="member in members"
          :key="member.id"
          :style="{ '--member-color': member.color }"
          :aria-label="`Meet ${member.name}`"
          @click="emit('member-select', member)"
        >
          <span>{{ member.initials }}</span>{{ member.name }}
        </button>
      </div>
      <a
        class="button button-outline back-to-top"
        href="#home"
        data-reveal
        @click.prevent="scrollToSection('home')"
        >Back to the beginning <ArrowUp :size="17"
      /></a>
      <div class="finale-small-note mono" data-reveal>
        <span class="status-dot"></span> FIVE MINDS. ONE TEAM. STILL JUST GETTING STARTED.
      </div>
    </div>
  </section>
  <footer class="footer">
    <div class="section-shell footer-main">
      <a
        href="#home"
        class="logo footer-logo"
        aria-label="SITAHT, back to top"
        @click.prevent="scrollToSection('home')"
        ><BrandMark :size="27" /><span>SITAHT<sup>®</sup></span></a
      ><span class="mono">© 2026 SITAHT CREATIVE TEAM</span
      ><span class="mono footer-credit"
        >DESIGNED WITH CREATIVITY <span class="text-lilac">&</span> TECHNOLOGY
        <BrandMark :size="15"
      /></span>
    </div>
    <div class="section-shell footer-bottom">
      <span>Independent minds. Collective energy.</span
      ><span>Made of ideas, code, and a little <Heart :size="11" /></span>
    </div>
  </footer>
</template>
