<script setup>
import { ref, nextTick } from "vue";
import Tabs from "../../../components/Tabs.vue";
import { receipt, download } from "../lib/export.js";
import { highlightMeasurements } from "../lib/calculations.js";
const props = defineProps({ recipeId: String, title: String, result: Object });
const tab = ref("ingredients"),
  open = ref(false),
  status = ref(""),
  fallback = ref(null),
  manual = ref(false);
const lines = receipt(props.title, props.result);
async function copy() {
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    status.value = "Copied";
  } catch {
    manual.value = true;
    await nextTick();
    fallback.value.select();
  }
}
function printRecipe(narrow) {
  document.body.classList.toggle("receipt", narrow);
  window.print();
}
</script>
<template>
  <div class="recipe__controls">
    <p class="recipe__status" role="status">{{ status }}</p>
    <textarea
      v-if="manual"
      ref="fallback"
      aria-label="Recipe to copy"
      readonly
      :value="lines.join('\n')"
    ></textarea>
  </div>
  <Tabs
    v-model="tab"
    panels
    label="Recipe section"
    :items="[
      ['ingredients', 'Ingredients'],
      ['method', 'Method'],
    ]"
  />
  <div class="recipe__panels">
    <section
      id="ingredients-panel"
      aria-labelledby="ingredients-tab"
      :hidden="tab !== 'ingredients'"
    >
      <h3>Ingredients</h3>
      <ul class="ingredients">
        <li v-for="(i, index) in result.ingredients" :key="index">
          <label class="checkbox"
            ><input
              type="checkbox"
              class="checkbox__input"
              :aria-label="'Mark ' + i + ' complete'"
            /><span class="checkbox__label">{{ i }}</span></label
          >
        </li>
      </ul>
    </section>
    <section
      id="method-panel"
      aria-labelledby="method-tab"
      :hidden="tab !== 'method'"
    >
      <h3>Method</h3>
      <ol class="method">
        <li
          v-for="(step, index) in result.steps"
          :key="index"
          v-html="highlightMeasurements(step, result.ingredients)"
        ></li>
      </ol>
    </section>
  </div>
  <div class="recipe__controls">
    <button
      class="button"
      :class="{ 'button--icon recipe__close': open }"
      :aria-label="open ? 'Close export options' : 'Print & export'"
      :aria-expanded="open"
      aria-controls="export-options"
      @click="open = !open"
    >
      {{ open ? "×" : "Print & export" }}
    </button>
    <div id="export-options" :hidden="!open">
      <button class="button" @click="printRecipe(false)">Print A4</button>
      <button class="button" @click="printRecipe(true)">Print narrow</button>
      <button class="button" @click="copy">Copy text</button>
      <button class="button" @click="download(recipeId, lines)">
        Export receipt image
      </button>
    </div>
  </div>
</template>
