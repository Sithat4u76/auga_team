<script setup>
import { ArrowUpRight, Sparkles } from 'lucide-vue-next'
import DialogShell from './DialogShell.vue'
import MemberAvatar from './MemberAvatar.vue'
defineProps({ member: { type: Object, default: null } })
const emit = defineEmits(['close'])
</script>
<template>
  <DialogShell
    :open="!!member"
    :title="member ? `Meet ${member.name}` : 'Team member'"
    @close="emit('close')"
  >
    <template v-if="member">
      <div
        class="member-dialog-art"
        :style="{ '--member-color': member.color, '--member-rgb': member.rgb }"
      >
        <MemberAvatar :member="member" large /><span class="dialog-art-label mono"
          >THE COLLECTIVE / MEMBER {{ member.number }}</span
        >
      </div>
      <div class="member-dialog-content" :style="{ '--member-color': member.color }">
        <span class="mini-label mono" :style="{ color: member.color }">{{ member.role }}</span>
        <h2>{{ member.name }}<span :style="{ color: member.color }">.</span></h2>
        <p class="member-tagline">{{ member.tagline }}</p>
        <p>{{ member.description }}</p>
        <h3 class="mono dialog-label">The toolkit</h3>
        <div class="skill-tags">
          <span v-for="skill in member.skills" :key="skill">{{ skill }}</span>
        </div>
        <h3 class="mono dialog-label">Beyond the code</h3>
        <div class="personality-tags">
          <span v-for="trait in member.personality" :key="trait"
            ><Sparkles :size="13" />{{ trait }}</span
          >
        </div>
        <div class="member-contribution">
          <ArrowUpRight :size="19" :style="{ color: member.color }" />
          <p>{{ member.contribution }}</p>
        </div>
        <span class="placeholder-note mono"
          >Roles & biographies are editable team placeholders.</span
        >
      </div>
    </template>
  </DialogShell>
</template>
