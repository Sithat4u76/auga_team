<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MemberAvatar from './MemberAvatar.vue'
import { members } from '../data/members'

gsap.registerPlugin(ScrollTrigger)
const emit = defineEmits(['member-select'])
const section = ref(null),
  viewport = ref(null),
  track = ref(null),
  pinArea = ref(null)
const activeIndex = ref(0)
const atStart = ref(true),
  atEnd = ref(false)
let media, scrollTween, resizeObserver
function step(direction) {
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'instant'
    : 'smooth'
  if (scrollTween?.scrollTrigger) {
    const next = Math.max(0, Math.min(4, activeIndex.value + direction))
    const trigger = scrollTween.scrollTrigger
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * (next / 4),
      behavior
    })
  } else {
    const max = Math.max(0, track.value.scrollWidth - viewport.value.clientWidth)
    const cardWidth = track.value.firstElementChild?.getBoundingClientRect().width || 350
    const gap = parseFloat(getComputedStyle(track.value).gap) || 22
    const left = Math.max(
      0,
      Math.min(max, viewport.value.scrollLeft + direction * (cardWidth + gap))
    )
    viewport.value.scrollTo({ left, behavior })
  }
}
function handleTrackScroll() {
  if (scrollTween?.scrollTrigger) return
  const max = Math.max(0, viewport.value.scrollWidth - viewport.value.clientWidth)
  const position = viewport.value.scrollLeft
  atStart.value = position < 2
  atEnd.value = position >= max - 2
  activeIndex.value = max > 0 ? Math.min(4, Math.floor((position / max) * 4 + 0.001)) : 0
}
function tilt(event) {
  if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--ry', `${((event.clientX - rect.left) / rect.width - 0.5) * 6}deg`)
  card.style.setProperty('--rx', `${-((event.clientY - rect.top) / rect.height - 0.5) * 5}deg`)
}
function resetTilt(event) {
  event.currentTarget.style.setProperty('--ry', '0deg')
  event.currentTarget.style.setProperty('--rx', '0deg')
}
onMounted(() => {
  resizeObserver = new ResizeObserver(handleTrackScroll)
  resizeObserver.observe(viewport.value)
  resizeObserver.observe(track.value)
  handleTrackScroll()
  media = gsap.matchMedia()
  media.add(
    '(min-width: 1024px) and (min-height: 900px) and (prefers-reduced-motion: no-preference)',
    () => {
      viewport.value.classList.add('is-scroll-pinned')
      scrollTween = gsap.to(track.value, {
        x: () => -(track.value.scrollWidth - viewport.value.clientWidth + 32),
        ease: 'none',
        scrollTrigger: {
          trigger: pinArea.value,
          start: 'top 88px',
          end: () =>
            `+=${Math.max(500, track.value.scrollWidth - viewport.value.clientWidth) * 1.5}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            activeIndex.value = Math.round(self.progress * 4)
            atStart.value = self.progress < 0.001
            atEnd.value = self.progress > 0.999
          }
        }
      })
      return () => {
        scrollTween = null
        viewport.value?.classList.remove('is-scroll-pinned')
      }
    }
  )
})
onBeforeUnmount(() => {
  media?.revert()
  resizeObserver?.disconnect()
})
</script>

<template>
  <section
    id="members"
    ref="section"
    class="members-section section-space"
    aria-labelledby="members-title"
  >
    <div ref="pinArea" class="members-pin-area">
      <div class="section-shell">
        <div class="section-kicker" data-reveal>
          <span class="section-index">02 /</span><span>Meet the members</span
          ><span class="kicker-line"></span
          ><span class="kicker-aside">The people make the difference.</span>
        </div>
        <div class="section-heading members-heading" data-reveal>
          <h2 id="members-title">
            FIVE MINDS.<br /><span class="text-lilac">INFINITE POSSIBILITIES.</span>
          </h2>
          <div class="members-heading-right">
            <p>
              Different strengths. Same wavelength.<br />Get to know our creative constellation.
            </p>
            <div class="carousel-controls">
              <span class="mono">0{{ activeIndex + 1 }} <span class="text-muted">/ 05</span></span
              ><button
                class="icon-button"
                aria-label="Previous members"
                :disabled="atStart"
                @click="step(-1)"
              >
                <ArrowLeft :size="18" /></button
              ><button
                class="icon-button"
                aria-label="Next members"
                :disabled="atEnd"
                @click="step(1)"
              >
                <ArrowRight :size="18" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div ref="viewport" class="members-viewport" @scroll.passive="handleTrackScroll">
        <div ref="track" class="members-track">
          <article
            v-for="member in members"
            :key="member.id"
            class="member-card"
            :style="{ '--member-color': member.color, '--member-rgb': member.rgb }"
            @pointermove="tilt"
            @pointerleave="resetTilt"
          >
            <div class="member-card-inner">
              <div class="member-card-top mono">
                <span>MEMBER / {{ member.number }}</span
                ><span class="member-online"><span></span> Open to possibilities</span>
              </div>
              <button
                class="member-preview"
                :aria-label="`Explore ${member.name}'s profile`"
                @click="emit('member-select', member)"
              >
                <MemberAvatar :member="member" />
              </button>
              <div class="member-card-copy">
                <span class="member-role mono">{{ member.role }}</span>
                <h3>{{ member.name }}<span>.</span></h3>
                <p>{{ member.description }}</p>
                <div class="skill-tags">
                  <span v-for="skill in member.skills.slice(0, 3)" :key="skill">{{
                    skill
                  }}</span><span :aria-label="`${member.skills.length - 3} more skills`"
                    >+{{ member.skills.length - 3 }}</span
                  >
                </div>
                <button class="member-card-link" @click="emit('member-select', member)">
                  <span>Meet {{ member.name.toLowerCase() }}</span
                  ><ArrowUpRight :size="19" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
      <div class="members-track-footer section-shell">
        <span class="mono"
          ><span class="tiny-cross">+</span> Individual talents. One extraordinary team.</span
        >
        <div class="members-mini-progress">
          <span :style="{ transform: `translateX(${activeIndex * 100}%)` }"></span>
        </div>
        <span class="mono members-scroll-note">Scroll to discover <ArrowRight :size="13" /></span>
      </div>
    </div>
  </section>
</template>
