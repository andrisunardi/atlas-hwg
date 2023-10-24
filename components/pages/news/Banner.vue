<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>
<template>
  <section class="sc-news-banner">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
