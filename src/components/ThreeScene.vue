<script setup>
import { ref } from 'vue'
import { useThreeScene } from '../composables/useThreeScene'
const props = defineProps({ variant: { type: String, default: 'hero' } })
const container = ref(null)
const { supported } = useThreeScene(container, { variant: props.variant })
</script>

<template>
  <div ref="container" class="three-scene" :class="`three-scene--${variant}`" aria-hidden="true">
    <div v-if="!supported" class="scene-fallback">
      <div></div>
      <div></div>
      <div></div>
    </div>
  </div>
</template>
