<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Lightbulb, PenTool, Code2, ScanLine, Rocket, ArrowRight } from 'lucide-vue-next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
const section = ref(null)
const steps = [
  {
    number: '01',
    name: 'Idea',
    subtitle: 'IT STARTS WITH A WHAT IF.',
    description: 'Brainstorming, asking questions, and finding the right direction.',
    icon: Lightbulb,
    color: '#9eacff'
  },
  {
    number: '02',
    name: 'Design',
    subtitle: 'GIVE THE IDEA A SHAPE.',
    description: 'Exploring interfaces, mapping experiences, and building prototypes.',
    icon: PenTool,
    color: '#c2a0ff'
  },
  {
    number: '03',
    name: 'Development',
    subtitle: 'THIS IS WHERE IT COMES ALIVE.',
    description: 'Connecting thoughtful frontend and reliable backend development.',
    icon: Code2,
    color: '#8bceeb'
  },
  {
    number: '04',
    name: 'Testing',
    subtitle: 'GOOD CAN ALWAYS BE BETTER.',
    description: 'Debugging, refining the details, and making every interaction count.',
    icon: ScanLine,
    color: '#95d8b8'
  },
  {
    number: '05',
    name: 'Launch',
    subtitle: 'READY FOR THE NEXT CHAPTER.',
    description: 'Bringing it all together and sharing our work with the world.',
    icon: Rocket,
    color: '#efbf99'
  }
]
let context
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  context = gsap.context(() => {
    gsap.from('.workflow-line-fill', {
      scaleX: 0,
      transformOrigin: 'left',
      ease: 'none',
      scrollTrigger: { trigger: section.value, start: 'top 65%', end: 'bottom 65%', scrub: 1 }
    })
    gsap.from('.workflow-icon', {
      rotateY: -50,
      y: 25,
      opacity: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.workflow-steps', start: 'top 85%', once: true }
    })
  }, section.value)
})
onBeforeUnmount(() => context?.revert())
</script>

<template>
  <section
    ref="section"
    id="workflow"
    class="workflow-section section-space"
    aria-labelledby="workflow-title"
  >
    <div class="section-shell">
      <div class="section-kicker" data-reveal>
        <span class="section-index">04 /</span><span>Our process</span
        ><span class="kicker-line"></span
        ><span class="kicker-aside">From the spark to the screen.</span>
      </div>
      <div class="section-heading" data-reveal>
        <h2 id="workflow-title">
          GREAT WORK DOESN’T<br />HAPPEN <span class="text-lilac">BY CHANCE.</span>
        </h2>
        <p>
          A shared process. Room to experiment.<br />Here’s how we turn “what if” into “what’s
          next.”
        </p>
      </div>
      <div class="workflow-steps">
        <div class="workflow-line" aria-hidden="true"><span class="workflow-line-fill"></span></div>
        <article
          v-for="step in steps"
          :key="step.number"
          class="workflow-step"
          :style="{ '--step-color': step.color }"
        >
          <div class="workflow-icon">
            <component :is="step.icon" :size="27" :stroke-width="1.35" /><span
              class="workflow-icon-spark"
            ></span>
          </div>
          <div class="workflow-step-number mono">
            <span>{{ step.number }}</span
            ><span class="workflow-point"></span>
          </div>
          <h3>{{ step.name }}<ArrowRight :size="17" /></h3>
          <span class="workflow-subtitle mono">{{ step.subtitle }}</span>
          <p>{{ step.description }}</p>
        </article>
      </div>
      <div class="process-footnote mono" data-reveal>
        <span>Not a straight line. A shared journey.</span
        ><span>MAKE. LEARN. ITERATE. REPEAT. ↻</span>
      </div>
    </div>
  </section>
</template>
