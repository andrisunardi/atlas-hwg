<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>
<template>
  <section class="sc-about-experience-view">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
