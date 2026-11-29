<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { ArrowUpRight, ArrowDown, Mouse } from 'lucide-vue-next'
import gsap from 'gsap'
import ThreeScene from './ThreeScene.vue'
import BrandMark from './BrandMark.vue'
import { members } from '../data/members'
import { scrollToSection } from '../composables/useScrollAnimation'
const props = defineProps({ ready: Boolean })
const emit = defineEmits(['member-select'])
const hero = ref(null)
let context
watch(
  () => props.ready,
  async (value) => {
    if (!value) return
    await nextTick()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    context = gsap.context(() => {
      gsap.from(
        '.hero-eyebrow, .hero-we, .hero-name, .hero-team, .hero-description, .hero-actions',
        { y: 30, opacity: 0, duration: 1.05, stagger: 0.095, ease: 'power3.out' }
      )
      gsap.from('.hero-art', { opacity: 0, scale: 0.92, duration: 1.7, ease: 'power2.out' })
      gsap.from('.floating-member', { opacity: 0, y: 15, stagger: 0.1, duration: 0.7, delay: 0.65 })
      gsap.from('.hero-bottom', { opacity: 0, duration: 0.8, delay: 0.7 })
    }, hero.value)
  }
)
onBeforeUnmount(() => context?.revert())
</script>

<template>
  <section
    id="home"
    ref="hero"
    class="hero"
    :class="{ 'is-ready': ready }"
    aria-labelledby="hero-title"
  >
    <div class="hero-grid-lines" aria-hidden="true"></div>
    <div class="hero-coordinate mono" aria-hidden="true">CREATIVE COLLECTIVE / VOL. 01 — 2026</div>
    <div class="hero-main section-shell">
      <div class="hero-copy">
        <div class="hero-eyebrow mono">
          <span class="status-dot"></span> Independent minds. Collective energy.
        </div>
        <h1 id="hero-title">
          <span class="hero-we">WE ARE</span
          ><span class="hero-name">SITAHT<span class="hero-name-dot">®</span></span
          ><span class="hero-team">CREATIVE TEAM<span class="tiny-star">✳</span></span>
        </h1>
        <p class="hero-description">
          Five minds. Different skills.<br /><span>One vision.</span> Endless possibilities.
        </p>
        <div class="hero-actions">
          <a
            class="button button-primary"
            href="#members"
            @click.prevent="scrollToSection('members')"
            >Explore our team <ArrowUpRight :size="18"
          /></a>
          <a class="button button-text" href="#skills" @click.prevent="scrollToSection('skills')"
            >Our skills <span class="small-arrow"><ArrowDown :size="14" /></span
          ></a>
        </div>
      </div>
      <div class="hero-art">
        <div class="hero-aura" data-parallax aria-hidden="true"></div>
        <ThreeScene variant="hero" />
        <div class="orbital-cross cross-one" aria-hidden="true">+</div>
        <div class="orbital-cross cross-two" aria-hidden="true">+</div>
        <span class="orbital-note mono" aria-hidden="true"
          >THE POWER OF<br />COLLECTIVE THINKING</span
        >
        <button
          v-for="(member, index) in members"
          :key="member.id"
          :class="`floating-member floating-member--${index + 1}`"
          :style="{ '--member-color': member.color, '--float-delay': `${index * -1.4}s` }"
          :aria-label="`Meet ${member.name}, ${member.role}`"
          @click="emit('member-select', member)"
        >
          <span class="floating-avatar">{{ member.initials }}</span><span class="floating-name"
            >{{ member.name }}<span class="floating-role">{{ member.role }}</span></span
          ><span class="floating-dot"></span>
        </button>
        <span class="hero-interact mono"><span></span> MOVE YOUR MOUSE. FEEL THE ENERGY.</span>
      </div>
    </div>
    <div class="hero-bottom section-shell">
      <div class="hero-manifesto">
        <BrandMark :size="29" /><span class="mono"
          >Built on curiosity.<br />Driven by what’s next.</span
        >
      </div>
      <a href="#about" class="scroll-cue mono" @click.prevent="scrollToSection('about')"
        ><span class="mouse-icon"><Mouse :size="16" /></span> Scroll to explore
        <ArrowDown :size="13"
      /></a>
      <div class="hero-edition mono">
        <span>DESIGN × CODE × POSSIBILITIES</span
        ><span class="edition-year">A NEW PERSPECTIVE — 2026</span>
      </div>
    </div>
  </section>
  <div
    class="marquee"
    role="img"
    aria-label="Creative development, UI/UX design, full-stack development, ideas into reality"
  >
    <div class="marquee-track" aria-hidden="true">
      <template v-for="repeat in 3" :key="repeat"
        ><span>Creative development</span><BrandMark :size="23" /><span>UI/UX design</span
        ><BrandMark :size="23" /><span>Full-stack thinking</span><BrandMark :size="23" /><span
          >Ideas into reality</span
        ><BrandMark :size="23"
      /></template>
    </div>
  </div>
</template>
