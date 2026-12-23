<script setup>
import RecipeDisclosure from "./RecipeDisclosure.vue";
import { ref, onMounted, onBeforeUnmount } from "vue";
const props = defineProps({ recipe: Object });
const emit = defineEmits(["dismiss", "continue"]);
const dialog = ref(null);
const answers = ref({ ...props.recipe.defaults });
onMounted(() => dialog.value.showModal());
onBeforeUnmount(() => dialog.value.close());
function optionLabel(option) {
  if (option === "self") return "Self-raising flour";
  if (option === "plain") return "Plain flour";
  // Units belong in calculated quantities, not in standalone choices.
  const text = option.replace(/^(ml|g) /, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function step(id, direction) {
  const input = dialog.value.querySelector("form").elements.namedItem(id);
  if (direction > 0) input.stepUp();
  else input.stepDown();
  answers.value[id] = input.valueAsNumber;
}
function submit(event) {
  emit("continue", Object.fromEntries(new FormData(event.target)));
}
</script>
<template>
  <dialog
    ref="dialog"
    class="questions"
    aria-labelledby="question-title"
    @cancel.prevent="emit('dismiss')"
  >
    <form class="questions__form" @submit.prevent="submit">
      <div class="questions__header">
        <h2 id="question-title" class="questions__title">{{ recipe.title }}</h2>
        <button
          type="button"
          class="button button--icon button--symbol button--subtle"
          aria-label="Close recipe questions"
          @click="emit('dismiss')"
        >
          ×
        </button>
      </div>
      <div class="questions__fields">
        <template v-for="[id, label, options, max] in recipe.fields" :key="id">
          <fieldset v-if="Array.isArray(options)" class="questions__choices">
            <legend class="questions__label">{{ label }}</legend>
            <label
              class="radio"
              v-for="option in options"
              :key="option"
            >
              <input
                class="radio__input"
                type="radio"
                :name="id"
                :value="option"
                v-model="answers[id]"
              />
              <span>{{ optionLabel(option) }}</span>
            </label>
          </fieldset>
          <div v-else class="questions__quantity">
            <div class="questions__controls">
              <label :for="'quantity-' + id">{{ label }}</label>
              <div class="questions__steps">
                <button
                  v-for="direction in [1, -1]"
                  :key="direction"
                  type="button"
                  class="button button--icon button--symbol button--subtle"
                  :aria-label="
                    (direction === 1 ? 'Increase' : 'Decrease') + ' quantity'
                  "
                  :disabled="
                    answers[id] !== '' &&
                    (direction === 1
                      ? answers[id] >= max
                      : answers[id] <= options)
                  "
                  @click="step(id, direction)"
                >
                  {{ direction === 1 ? "+" : "−" }}
                </button>
              </div>
            </div>
            <input
              class="questions__number"
              :class="{ 'questions__number--wide': max >= 100 }"
              type="number"
              inputmode="numeric"
              :id="'quantity-' + id"
              :name="id"
              :min="options"
              :max="max"
              required
              v-model="answers[id]"
            />
          </div>
        </template>
      </div>
      <div class="questions__actions">
        <RecipeDisclosure
          panel-id="recipe-details"
          label="Recipe details"
          close-label="Close recipe details"
        >
          <template #label>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="3" stroke-linecap="round"
              aria-hidden="true">
              <path d="M12 11v7M12 6h.01" />
            </svg>
          </template>
          <template #action>
            <button type="submit" class="button button--primary">Continue</button>
          </template>
          <slot />
        </RecipeDisclosure>
      </div>
    </form>
  </dialog>
</template>
