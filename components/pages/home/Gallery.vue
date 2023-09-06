<script setup lang="ts">
import data from "../../../content/Gallery.json"
</script>

<template>
  <section class="sc-home-gallery py-main">
    <SectionCardList v-bind="data" />
  </section>
</template>
<style></style>
