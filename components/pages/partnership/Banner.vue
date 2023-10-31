<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="sc-partnership-banner">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
