<script setup>
import { ref, watch, nextTick } from 'vue'
import { ArrowUpRight, Check, Layers, Users, Code2 } from 'lucide-vue-next'
import DialogShell from './DialogShell.vue'
import ProjectArtwork from './ProjectArtwork.vue'
const props = defineProps({ project: { type: Object, default: null } })
const emit = defineEmits(['close'])
const tab = ref('overview')
watch(
  () => props.project,
  () => {
    tab.value = 'overview'
  }
)
async function handleTabs(event) {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  tab.value =
    event.key === 'Home'
      ? 'overview'
      : event.key === 'End'
        ? 'process'
        : tab.value === 'overview'
          ? 'process'
          : 'overview'
  await nextTick()
  document.getElementById(`project-${tab.value}-tab`)?.focus()
}
</script>
<template>
  <DialogShell
    :open="!!project"
    :title="project?.title || 'Project details'"
    wide
    @close="emit('close')"
  >
    <template v-if="project">
      <div class="project-dialog-art"><ProjectArtwork :project="project" expanded /></div>
      <div class="project-dialog-content">
        <div class="project-dialog-topline mono">
          <span :style="{ color: project.color }">{{ project.category }}</span
          ><span>{{ project.type }} / {{ project.year }}</span>
        </div>
        <h2>{{ project.title }}<ArrowUpRight :size="28" :style="{ color: project.color }" /></h2>
        <p class="project-dialog-subtitle">{{ project.subtitle }}</p>
        <div class="skill-tags">
          <span v-for="technology in project.technologies" :key="technology">{{ technology }}</span>
        </div>
        <div
          class="project-tabs"
          @keydown="handleTabs"
          role="tablist"
          aria-label="Project information"
        >
          <button
            id="project-overview-tab"
            role="tab"
            :tabindex="tab === 'overview' ? 0 : -1"
            :aria-selected="tab === 'overview'"
            aria-controls="project-tab-content"
            :class="{ active: tab === 'overview' }"
            @click="tab = 'overview'"
          >
            Overview</button
          ><button
            id="project-process-tab"
            role="tab"
            :tabindex="tab === 'process' ? 0 : -1"
            :aria-selected="tab === 'process'"
            aria-controls="project-tab-content"
            :class="{ active: tab === 'process' }"
            @click="tab = 'process'"
          >
            Team & process
          </button>
        </div>
        <div
          id="project-tab-content"
          class="project-tab-content"
          role="tabpanel"
          :aria-labelledby="`project-${tab}-tab`"
        >
          <template v-if="tab === 'overview'"
            ><p>{{ project.description }}</p>
            <div class="project-features">
              <span v-for="feature in project.features" :key="feature"
                ><Check :size="15" :style="{ color: project.color }" />{{ feature }}</span
              >
            </div></template
          ><template v-else
            ><div class="project-process-block">
              <Layers :size="20" :style="{ color: project.color }" />
              <div>
                <h3>The challenge</h3>
                <p>{{ project.challenge }}</p>
              </div>
            </div>
            <div class="project-process-block">
              <Users :size="20" :style="{ color: project.color }" />
              <div>
                <h3>Our contribution</h3>
                <p>{{ project.contribution }}</p>
              </div>
            </div></template
          >
        </div>
        <div class="project-demo-notice">
          <Code2 :size="17" />
          <p>
            This is a local concept showcase with mock content. No backend, live service, or
            external destination is connected.
          </p>
        </div>
        <button class="button button-outline project-return" @click="emit('close')">
          Back to all projects <ArrowUpRight :size="16" />
        </button>
      </div>
    </template>
  </DialogShell>
</template>
