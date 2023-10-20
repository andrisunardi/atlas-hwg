<script setup lang="ts">
import data from "@/components/data/news/Others.json"
</script>
<template>
  <section :class="data.args.sectionName">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>
