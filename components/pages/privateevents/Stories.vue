<script setup lang="ts">
import data from "@/components/data/privateevents/Stories.json"
</script>
<template>
  <section class="sc-privateevents-stories">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>
