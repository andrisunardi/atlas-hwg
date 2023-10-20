<script setup lang="ts">
import data from "@/components/data/news/Banner.json"
</script>
<template>
  <section class="sc-news-banner">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
