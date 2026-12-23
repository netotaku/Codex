<script setup>
import InfoIcon from "../../../components/InfoIcon.vue";
import RecipeDisclosure from "./RecipeDisclosure.vue";
import { ref, nextTick, onMounted, onUnmounted } from "vue";
import Tabs from "../../../components/Tabs.vue";
import { loadPhoto } from "../lib/photography.js";
import { receipt, download } from "../lib/export.js";
import { highlightMeasurements } from "../lib/calculations.js";
const props = defineProps({ recipeId: String, title: String, result: Object });
const tab = ref("info"),
  status = ref(""),
  fallback = ref(null),
  manual = ref(false);
const photo = ref(null);
const request = new AbortController();
onMounted(async () => {
  photo.value = await loadPhoto(props.recipeId, request.signal);
});
onUnmounted(() => request.abort());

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
  <template v-if="photo">
    <Teleport to=".hero">
      <img class="hero__photo" :src="photo.src" alt="" />
    </Teleport>
    <Teleport to=".footer__links">
      <span> · </span>
      <a class="footer__credit" :href="photo.href" target="_blank" rel="noopener noreferrer">{{ photo.credit }}</a>
    </Teleport>
  </template>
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
  >
    <button
      id="info-tab"
      type="button"
      class="button button--icon"
      :class="{ 'button--info': tab !== 'info' }"
      aria-label="Recipe information"
      aria-controls="info-panel"
      :aria-pressed="tab === 'info'"
      @click="tab = 'info'"
    >
      <InfoIcon />
    </button>
  </Tabs>
  <div class="recipe__panels">
    <section id="info-panel" aria-labelledby="info-tab" :hidden="tab !== 'info'">
      <slot />
    </section>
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
  <div class="recipe__controls recipe__controls--export">
    <RecipeDisclosure
      panel-id="export-options"
      label="Print &amp; export"
      close-label="Close export options"
    >
      <button class="button" @click="printRecipe(false)">Print A4</button>
      <button class="button" @click="printRecipe(true)">Print narrow</button>
      <button class="button" @click="copy">Copy text</button>
      <button class="button" @click="download(recipeId, lines)">
        Export receipt image
      </button>
    </RecipeDisclosure>
  </div>
</template>
