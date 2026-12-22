<script setup>
import { ref } from "vue";
import Tabs from "./Tabs.vue";
const tab = ref("ingredients");
</script>
<template>
  <Tabs
    v-model="tab"
    label="Recipe section"
    panels
    :items="[
      ['ingredients', 'Ingredients'],
      ['method', 'Method'],
    ]"
  />
  <p id="ingredients-panel" :hidden="tab !== 'ingredients'">3 ripe bananas</p>
  <p id="method-panel" :hidden="tab !== 'method'">Mash 3 ripe bananas.</p>
</template>
