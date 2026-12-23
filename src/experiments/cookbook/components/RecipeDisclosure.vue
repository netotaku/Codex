<script setup>
import { ref } from "vue";
defineProps({ panelId: String, label: String, closeLabel: String });
const open = ref(false);
</script>

<template>
  <button
    type="button"
    class="button"
    :class="{ 'button--icon': open || $slots.label, 'button--symbol': open, 'button--info': !open && $slots.label }"
    :aria-label="open ? closeLabel : label"
    :aria-expanded="open"
    :aria-controls="panelId"
    @click="open = !open"
  >
    <span v-if="open">×</span>
    <slot v-else name="label">{{ label }}</slot>
  </button>
  <slot name="action" />
  <div :id="panelId" :hidden="!open">
    <slot />
  </div>
</template>
