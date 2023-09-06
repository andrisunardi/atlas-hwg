<script setup lang="ts">
import data from "../../../content/Banner.json"
</script>

<template>
  <section :class="data.args.sectionName">
    <SectionCover v-bind="data" />
  </section>
</template>
<style></style>
