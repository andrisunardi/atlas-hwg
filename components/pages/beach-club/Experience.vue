<script setup lang="ts">
import data from "../../../content/Experience.json"
</script>

<template>
  <section :class="data.args.sectionName">
    <SectionGeneral v-bind="data" />
  </section>
</template>
<style></style>
