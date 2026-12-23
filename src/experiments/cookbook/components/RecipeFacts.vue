<script setup>
import { photo } from "../lib/photography.js";
defineProps({ recipeId: String, facts: Object });
</script>
<template>
  <figure v-if="recipeId" class="recipe-hero" hidden>
    <div
      class="recipe-hero__photo"
      :data-photo="recipeId"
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
</template>
