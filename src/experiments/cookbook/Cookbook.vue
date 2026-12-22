<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import data from "./data/recipes.js";
import { info, build } from "./lib/calculations.js";
import { photo } from "./lib/photography.js";
import RecipeIndex from "./components/RecipeIndex.vue";
import RecipeView from "./components/RecipeView.vue";
const key = ref(""),
  filter = ref("all"),
  answers = ref({}),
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
function route() {
  const hash = location.hash.slice(1);
  result.value = null;
  if (Object.hasOwn(data, hash)) {
    key.value = hash;
    answers.value = { ...recipe.value.defaults };
  } else {
    key.value = "";
    filter.value = ["healthy", "arfid"].includes(hash) ? hash : "all";
  }
  top();
}
function random() {
  const ids = entries.value.map(([id]) => id).filter((id) => id !== key.value);
  if (ids.length) location.hash = ids[Math.floor(Math.random() * ids.length)];
}
function submit(event) {
  result.value = build(
    key.value,
    Object.fromEntries(new FormData(event.target)),
  );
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
  <RecipeIndex v-if="!recipe" :filter="filter" :entries="entries" />
  <section v-else :key="key" class="recipe">
    <h2>{{ recipe.title }}</h2>
    <figure class="recipe-hero" hidden>
      <div
        class="recipe-hero__photo"
        :data-photo="key"
        @vue:mounted="({ el }) => photo(el)"
      ></div>
    </figure>
    <div class="table-wrap">
      <table class="table facts">
        <tbody>
          <tr v-for="(value, label) in facts" :key="label">
            <th scope="row">{{ label }}</th>
            <td>{{ value }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <form v-if="!result" @submit.prevent="submit">
      <fieldset v-for="[id, label, options, max] in recipe.fields" :key="id">
        <legend>{{ label }}</legend>
        <template v-if="Array.isArray(options)"
          ><label class="radio" v-for="option in options" :key="option"
            ><input
              type="radio"
              class="radio__input"
              :name="id"
              :value="option"
              v-model="answers[id]"
            />
            {{
              option === "self"
                ? "Self-raising flour"
                : option === "plain"
                  ? "Plain flour"
                  : option
            }}</label
          ></template
        >
        <input
          v-else
          class="field"
          type="number"
          :aria-label="label"
          :name="id"
          :min="options"
          :max="max"
          required
          v-model="answers[id]"
        />
      </fieldset>
      <button type="submit" class="button button--primary">Continue</button>
      <a href="#">Cancel</a>
    </form>
    <RecipeView
      v-else
      :recipe-id="key"
      :title="recipe.title"
      :result="result"
    />
  </section>
</template>
