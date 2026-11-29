import { onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation(root) {
  let context
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true }
        })
      })
      gsap.utils.toArray('[data-stagger]').forEach((element) => {
        gsap.from(element.children, {
          y: 25,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        })
      })
      gsap.utils.toArray('[data-parallax]').forEach((element) => {
        gsap.fromTo(
          element,
          { y: -24 },
          {
            y: 24,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 }
          }
        )
      })
    }, root.value)
  })
  onBeforeUnmount(() => context?.revert())
}

export function scrollToSection(id) {
  const element = document.getElementById(id)
  if (!element) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: element.getBoundingClientRect().top + window.scrollY - 86,
    behavior: reduced ? 'instant' : 'smooth'
  })
  history.replaceState(null, '', `#${id}`)
}
