<script setup lang="ts">
import data from "../../data/news/NewsForYou.json"
</script>
<template>
  <section class="sc-news-news-for-you">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>