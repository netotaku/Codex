<script setup>
import { computed } from "vue";
import Tabs from "../../../components/Tabs.vue";
import { info } from "../lib/calculations.js";
const props = defineProps({ filter: String, entries: Array });
const groups = computed(() => {
  const result = {};
  for (const entry of [...props.entries].sort((a, b) =>
    a[1].title.localeCompare(b[1].title),
  )) {
    const letter = entry[1].title[0].toUpperCase();
    (result[letter] ??= []).push(entry);
  }
  return result;
});
function select(id) {
  location.hash = id === "all" ? "recipe-index" : id;
}
</script>
<template>
  <Tabs
    label="Recipe filter"
    :model-value="filter"
    @update:model-value="select"
    :items="[
      ['all', 'All'],
      ['healthy', 'Healthy'],
      ['arfid', 'Comfort'],
    ]"
  />
  <p v-if="filter === 'healthy'">
    Ideas for everyday meals: more vegetables, pulses, whole grains and fish.
  </p>
  <p v-if="filter === 'arfid'">
    Familiar favourites and flexible meals, with no pressure to try new foods.
  </p>
  <template v-for="(items, letter) in groups" :key="letter">
    <h2 class="catalogue__letter">{{ letter }}</h2>
    <div class="table-wrap">
      <table class="table catalogue">
        <thead>
          <tr>
            <th scope="col">Recipe</th>
            <th scope="col">Time</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="[id, d] in items" :key="id">
            <th scope="row">
              <a :href="'#' + id">{{ d.title }}</a
              ><small>{{ info[id].profile }}</small>
            </th>
            <td>{{ info[id].total }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
</template>
