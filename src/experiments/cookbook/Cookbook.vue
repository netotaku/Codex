<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import data from "./data/recipes.js";
import { info, build } from "./lib/calculations.js";
import RecipeFacts from "./components/RecipeFacts.vue";
import RecipeQuestions from "./components/RecipeQuestions.vue";
import RecipeIndex from "./components/RecipeIndex.vue";
import RecipeView from "./components/RecipeView.vue";
const key = ref(""),
  filter = ref("all"),
  result = ref(null);
const recipe = computed(() => data[key.value]);
const entries = computed(() =>
  Object.entries(data).filter(
    ([, d]) => filter.value === "all" || d[filter.value],
  ),
);
const facts = computed(() => {
  const i = info[key.value];
  return {
    Prep: i.prep,
    Cook: i.cook,
    Total: i.total,
    Difficulty: i.difficulty,
    Category: i.profile,
  };
});
function top() {
  window.scrollTo({
    top: 0,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
function route(event) {
  const hash = location.hash.slice(1);
  const wasChoosing = key.value && !result.value;
  result.value = null;
  if (Object.hasOwn(data, hash)) {
    key.value = hash;
    return;
  } else {
    key.value = "";
    filter.value = ["healthy", "arfid"].includes(hash) ? hash : "all";
  }
  if (!wasChoosing && (event || hash)) {
    requestAnimationFrame(() => {
      if (key.value) return;
      const index = document.getElementById("recipe-index");
      window.scrollTo({
        top: window.scrollY + index.getBoundingClientRect().top,
        behavior: "instant",
      });
    });
  }
}
function dismiss() {
  const hash = filter.value === "all" ? "" : "#" + filter.value;
  history.replaceState(null, "", location.pathname + location.search + hash);
  route();
}
function random() {
  const ids = entries.value.map(([id]) => id).filter((id) => id !== key.value);
  if (ids.length) location.hash = ids[Math.floor(Math.random() * ids.length)];
}
function submit(answers) {
  result.value = build(key.value, answers);
  top();
}
onMounted(() => {
  route();
  window.addEventListener("hashchange", route);
  document.querySelector("#random-recipe").addEventListener("click", random);
});
onUnmounted(() => {
  window.removeEventListener("hashchange", route);
  document
    .querySelector("#random-recipe")
    ?.removeEventListener("click", random);
});
</script>
<template>
  <RecipeIndex v-if="!result" :filter="filter" :entries="entries" />
  <RecipeQuestions
    v-if="recipe && !result"
    :key="key"
    :recipe="recipe"
    @dismiss="dismiss"
    @continue="submit"
  >
    <RecipeFacts :facts="facts" />
  </RecipeQuestions>
  <section v-if="result" class="recipe">
    <h2
      tabindex="-1"
      @vue:mounted="({ el }) => el.focus({ preventScroll: true })"
    >
      {{ recipe.title }}
    </h2>
    <RecipeView :recipe-id="key" :title="recipe.title" :result="result">
      <RecipeFacts :facts="facts" />
    </RecipeView>
  </section>
</template>
