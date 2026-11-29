<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { ArrowUpRight, Menu, X } from 'lucide-vue-next'
import BrandMark from './BrandMark.vue'
import { scrollToSection } from '../composables/useScrollAnimation'

const open = ref(false)
const scrolled = ref(false)
const active = ref('home')
const links = [
  { id: 'home', text: 'Home' },
  { id: 'about', text: 'About' },
  { id: 'members', text: 'Members' },
  { id: 'skills', text: 'Skills' },
  { id: 'projects', text: 'Projects' }
]
const header = ref(null)
const menuToggle = ref(null)
let scrollFrame = 0,
  previousOverflow = ''
watch(
  open,
  (value) => {
    if (value) {
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = previousOverflow
    }
  },
  { flush: 'sync' }
)
const handleScroll = () => {
  if (scrollFrame) return
  scrollFrame = requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 30
    // A positional lookup also handles Page Down / End and large anchor jumps.
    const current = [...links].reverse().find((link) => {
      const section = document.getElementById(link.id)
      return section && section.getBoundingClientRect().top <= window.innerHeight * 0.38
    })
    active.value = current?.id || 'home'
    scrollFrame = 0
  })
}
const handleResize = () => {
  if (window.innerWidth >= 768) open.value = false
  handleScroll()
}
async function navigate(id) {
  const fromMenu = open.value
  open.value = false
  await nextTick()
  scrollToSection(id)
  if (fromMenu) menuToggle.value?.focus({ preventScroll: true })
}
function onKey(event) {
  if (!open.value) return
  if (event.key === 'Escape') {
    open.value = false
    menuToggle.value?.focus({ preventScroll: true })
  }
  if (event.key === 'Tab') {
    const items = [...header.value.querySelectorAll('a, button')].filter(
      (item) => item.offsetParent !== null
    )
    const first = items[0],
      last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }
}
onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', handleResize)
  handleScroll()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(scrollFrame)
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', handleResize)
  if (open.value) document.body.style.overflow = previousOverflow
})
</script>

<template>
  <header ref="header" class="navbar" :class="{ 'is-scrolled': scrolled, 'menu-is-open': open }">
    <div class="nav-inner section-shell">
      <a
        href="#home"
        class="logo"
        aria-label="SITAHT, back to home"
        @click.prevent="navigate('home')"
        ><BrandMark :size="29" /><span>SITAHT<sup>®</sup></span></a
      >
      <nav class="desktop-nav" aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :class="{ active: active === link.id }"
          :aria-current="active === link.id ? 'location' : undefined"
          @click.prevent="navigate(link.id)"
          >{{ link.text }}</a
        >
      </nav>
      <a href="#members" class="nav-cta" @click.prevent="navigate('members')"
        >Meet the team <ArrowUpRight :size="15"
      /></a>
      <button
        ref="menuToggle"
        class="menu-toggle icon-button"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        @click="open = !open"
      >
        <X v-if="open" :size="22" /><Menu v-else :size="22" />
      </button>
    </div>
    <Transition name="mobile-menu">
      <nav v-if="open" id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation">
        <a
          v-for="(link, i) in links"
          :key="link.id"
          :href="`#${link.id}`"
          @click.prevent="navigate(link.id)"
          ><span class="mono">0{{ i + 1 }}</span
          >{{ link.text }}<ArrowUpRight :size="24"
        /></a>
        <p class="mono"><span class="status-dot"></span> Independent minds. Collective energy.</p>
      </nav>
    </Transition>
  </header>
</template>
