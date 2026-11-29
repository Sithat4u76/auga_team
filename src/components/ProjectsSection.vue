<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Sparkles } from 'lucide-vue-next'
import { projects } from '../data/projects'
import ProjectArtwork from './ProjectArtwork.vue'
import ProjectDialog from './ProjectDialog.vue'
const selected = ref(null)
function tilt(event) {
  if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty(
    '--px',
    `${((event.clientX - rect.left) / rect.width - 0.5) * 4}deg`
  )
  event.currentTarget.style.setProperty(
    '--py',
    `${-((event.clientY - rect.top) / rect.height - 0.5) * 4}deg`
  )
}
function reset(event) {
  event.currentTarget.style.setProperty('--px', '0deg')
  event.currentTarget.style.setProperty('--py', '0deg')
}
</script>
<template>
  <section id="projects" class="projects-section section-space" aria-labelledby="projects-title">
    <div class="section-shell">
      <div class="section-kicker" data-reveal>
        <span class="section-index">05 /</span><span>Selected explorations</span
        ><span class="kicker-line"></span
        ><span class="kicker-aside">Built to learn. Made to matter.</span>
      </div>
      <div class="section-heading" data-reveal>
        <h2 id="projects-title">LESS TALK.<br /><span class="text-lilac">MORE MAKING.</span></h2>
        <div>
          <p>A few things we’re imagining, designing,<br />and bringing to life. Together.</p>
          <span class="projects-demo-label mono"
            ><Sparkles :size="12" /> CONCEPT PROJECTS / 2026</span
          >
        </div>
      </div>
      <div class="project-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="project-card"
          :class="{ 'project-featured': index < 2 }"
          :style="{ '--project-color': project.color }"
          data-reveal
        >
          <button
            class="project-preview"
            :aria-label="`View ${project.title}, ${project.subtitle}`"
            @click="selected = project"
            @pointermove="tilt"
            @pointerleave="reset"
          >
            <ProjectArtwork :project="project" /><span class="project-preview-label mono"
              >{{ project.number }} / {{ project.type }}</span
            ><span class="project-preview-arrow"><ArrowUpRight :size="25" /></span
            ><span class="project-view-pill">Explore project <ArrowUpRight :size="14" /></span>
          </button>
          <div class="project-caption">
            <span class="project-category mono">{{ project.category }}</span>
            <h3>
              <button @click="selected = project">
                {{ project.title }}<ArrowUpRight :size="22" />
              </button>
            </h3>
            <span class="project-subtitle">{{ project.subtitle }}</span>
            <p>{{ project.description }}</p>
            <div class="project-card-bottom">
              <div class="project-technologies">
                <span v-for="technology in project.technologies" :key="technology">{{
                  technology
                }}</span>
              </div>
              <button
                class="project-view-link"
                :aria-label="`View project ${project.title}`"
                @click="selected = project"
              >
                View project <ArrowUpRight :size="13" />
              </button>
            </div>
          </div>
        </article>
      </div>
      <div class="projects-bottom-note mono" data-reveal>
        <span><span class="status-dot"></span> A work in progress. Just like us.</span
        ><span>Curiosity is our favorite technology.</span>
      </div>
    </div>
    <ProjectDialog :project="selected" @close="selected = null" />
  </section>
</template>
