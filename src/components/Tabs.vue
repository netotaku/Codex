<script setup>
defineProps({
  items: Array,
  label: String,
  modelValue: String,
  panels: Boolean,
});
defineEmits(["update:modelValue"]);
</script>
<template>
  <div
    class="tabs"
    :class="{ 'tabs--wide': panels }"
    role="group"
    :aria-label="label"
  >
    <slot />
    <button
      v-for="[id, text] in items"
      :key="id"
      type="button"
      class="button tabs__item"
      :id="panels ? id + '-tab' : id"
      :aria-controls="panels ? id + '-panel' : undefined"
      :aria-pressed="modelValue === id"
      @click="$emit('update:modelValue', id)"
    >
      {{ text }}
    </button>
  </div>
</template>
