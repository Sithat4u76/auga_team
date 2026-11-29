<script setup>
import { ref } from 'vue'
import { useScrollAnimation } from '../composables/useScrollAnimation'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import MembersSection from '../components/MembersSection.vue'
import SkillsSection from '../components/SkillsSection.vue'
import WorkflowSection from '../components/WorkflowSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import FooterSection from '../components/FooterSection.vue'
import MemberDialog from '../components/MemberDialog.vue'
defineProps({ ready: Boolean })
const root = ref(null)
const selectedMember = ref(null)
useScrollAnimation(root)
</script>
<template>
  <div ref="root">
    <main id="main-content">
      <HeroSection
        :ready="ready"
        @member-select="selectedMember = $event"
      /><AboutSection /><MembersSection
        @member-select="selectedMember = $event"
      /><SkillsSection /><WorkflowSection /><ProjectsSection /><FooterSection
        @member-select="selectedMember = $event"
      />
    </main>
    <MemberDialog :member="selectedMember" @close="selectedMember = null" />
  </div>
</template>
