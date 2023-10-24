<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>
<template>
  <section class="sc-news-news-for-you py-5">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>
