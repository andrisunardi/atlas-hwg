<script setup lang="ts">
import data from "../../../content/News4.json"
</script>

<template>
  <section :class="data.args.sectionName">
    <SectionNews v-bind="data" />
  </section>
</template>
<style></style>
