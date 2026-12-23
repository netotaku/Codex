<script setup>
defineProps({ facts: Object });
</script>
<template>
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
