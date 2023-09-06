<script setup lang="ts">
import data from "../../data/about/360Map.json"
</script>
<template>
  <section class="sc-about-360-map">
    <SectionCardList v-bind="data" />
  </section>
</template>

<style></style>