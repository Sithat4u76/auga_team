<script setup>
import { ref, computed } from 'vue'
import { Orbit, X, MousePointer2, ArrowUpRight } from 'lucide-vue-next'
import ThreeScene from './ThreeScene.vue'
import { skills, skillCategories } from '../data/skills'
const category = ref('all')
const selected = ref(null)
const stage = ref(null)
const count = computed(() =>
  category.value === 'all'
    ? skills.length
    : skills.filter((s) => s.category === category.value).length
)
const getColor = (id) => skillCategories.find((c) => c.id === id)?.color || '#b6a0fb'
function filter(id) {
  category.value = id
  selected.value = null
}
function move(event) {
  if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
  const rect = stage.value.getBoundingClientRect()
  stage.value.style.setProperty(
    '--pointer-x',
    `${(event.clientX - rect.left - rect.width / 2) * 0.035}px`
  )
  stage.value.style.setProperty(
    '--pointer-y',
    `${(event.clientY - rect.top - rect.height / 2) * 0.035}px`
  )
}
function reset() {
  stage.value.style.setProperty('--pointer-x', '0px')
  stage.value.style.setProperty('--pointer-y', '0px')
}
</script>

<template>
  <section id="skills" class="skills-section section-space" aria-labelledby="skills-title">
    <div class="section-shell">
      <div class="section-kicker" data-reveal>
        <span class="section-index">03 /</span><span>The skills universe</span
        ><span class="kicker-line"></span
        ><span class="kicker-aside">Always learning. Always evolving.</span>
      </div>
      <div class="section-heading" data-reveal>
        <h2 id="skills-title">
          OUR WORLD.<br /><span class="text-lilac">OUR POSSIBILITIES.</span>
        </h2>
        <p>A connected universe of tools and talents.<br />Explore what we bring to the table.</p>
      </div>
      <div class="skill-filters" role="group" aria-label="Filter skills by category" data-reveal>
        <button
          v-for="item in skillCategories"
          :key="item.id"
          :class="{ active: category === item.id }"
          :aria-pressed="category === item.id"
          @click="filter(item.id)"
        >
          {{ item.name }}<sup>{{ String(item.count).padStart(2, '0') }}</sup>
        </button>
      </div>
      <div ref="stage" class="skills-stage" @pointermove="move" @pointerleave="reset">
        <div class="skills-stage-grid" aria-hidden="true"></div>
        <div class="skills-core" data-parallax><ThreeScene variant="universe" /></div>
        <div class="universe-center-label mono" aria-hidden="true">
          <Orbit :size="21" /><span>CONNECTED<br />BY CURIOSITY</span>
        </div>
        <span class="universe-coordinate top-left mono" aria-hidden="true"
          >[ EXPLORE THE CONSTELLATION ]</span
        ><span class="universe-coordinate bottom-right mono" aria-hidden="true"
          >16 SKILLS / 05 DIMENSIONS</span
        >
        <div
          v-for="(skill, index) in skills"
          :key="skill.name"
          class="skill-node-position"
          :class="{
            'is-filtered': category !== 'all' && category !== skill.category,
            'is-selected': selected?.name === skill.name,
            'skill-node-large': skill.size === 'large'
          }"
          :style="{
            left: `${skill.x}%`,
            top: `${skill.y}%`,
            '--skill-color': getColor(skill.category),
            '--float-delay': `${index * -0.55}s`,
            '--depth': ((index % 4) + 1) * 0.6
          }"
        >
          <div class="skill-node-float">
            <button
              class="skill-node"
              :aria-pressed="selected?.name === skill.name"
              :disabled="category !== 'all' && category !== skill.category"
              @click="selected = skill"
            >
              <span class="skill-symbol">{{ skill.symbol }}</span
              ><span>{{ skill.name }}</span
              ><ArrowUpRight class="skill-node-arrow" :size="12" />
            </button>
          </div>
        </div>
      </div>
      <div class="skill-insight" aria-live="polite">
        <template v-if="selected"
          ><div
            class="insight-symbol"
            :style="{
              color: getColor(selected.category),
              '--skill-color': getColor(selected.category)
            }"
          >
            {{ selected.symbol }}
          </div>
          <div class="insight-copy">
            <div>
              <h3>{{ selected.name }}</h3>
              <span class="mono" :style="{ color: getColor(selected.category) }">{{
                selected.category
              }}</span>
            </div>
            <p>{{ selected.description }}</p>
            <span class="insight-use mono">{{ selected.use }}</span>
          </div>
          <button class="icon-button" aria-label="Close skill details" @click="selected = null">
            <X :size="17" /></button
        ></template>
        <template v-else
          ><MousePointer2 :size="20" class="text-lilac" />
          <p>A universe of capabilities.<span> Click a skill to explore.</span></p>
          <span class="mono insight-count"
            >{{ String(count).padStart(2, '0') }} SKILLS IN ORBIT</span
          ></template
        >
      </div>
    </div>
  </section>
</template>
