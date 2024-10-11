<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="sc-about-banner">
    <SectionCover v-bind="data" />
    <!-- <NuxtImg loading="lazy"
      src="/img/about/img_about-gfx.svg"
      alt="gfx"
      class="img-gfx img-fluid scroll-slideInLeft slideInLeft d1"
    /> -->
  </section>
</template>

<style></style>
