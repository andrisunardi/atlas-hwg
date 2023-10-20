<script setup lang="ts">
import data from "@/components/data/news/NewsForYou.json"
</script>
<template>
  <section class="sc-news-news-for-you py-5">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>
