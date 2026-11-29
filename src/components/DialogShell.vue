<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { X } from 'lucide-vue-next'
const props = defineProps({ open: Boolean, title: { type: String, required: true }, wide: Boolean })
const emit = defineEmits(['close'])
const dialog = ref(null)
let previousFocus, previousOverflow
function close() {
  emit('close')
}
function keydown(event) {
  if (!props.open) return
  if (event.key === 'Escape') close()
  if (event.key !== 'Tab') return
  const focusable = dialog.value?.querySelectorAll('button, a[href], input, [tabindex="0"]')
  if (!focusable?.length) return
  const first = focusable[0],
    last = focusable[focusable.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
watch(
  () => props.open,
  async (open) => {
    if (open) {
      previousFocus = document.activeElement
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', keydown)
      await nextTick()
      const closeButton = dialog.value?.querySelector('button')
      if (closeButton) closeButton.focus()
      else dialog.value?.focus()
    } else {
      document.body.style.overflow = previousOverflow || ''
      window.removeEventListener('keydown', keydown)
      previousFocus?.focus({ preventScroll: true })
    }
  }
)
onBeforeUnmount(() => {
  if (props.open) document.body.style.overflow = previousOverflow || ''
  window.removeEventListener('keydown', keydown)
})
</script>
<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div v-if="open" class="dialog-backdrop" @click.self="close">
        <section
          ref="dialog"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          tabindex="-1"
          class="dialog-panel"
          :class="{ 'dialog-wide': wide }"
        >
          <button class="dialog-close icon-button" :aria-label="`Close ${title}`" @click="close">
            <X :size="21" />
          </button>
          <slot />
        </section>
      </div>
    </Transition>
  </Teleport>
</template>
