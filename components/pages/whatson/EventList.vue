<script setup lang="ts">
import data from "../../data/whatson/EventList.json"
</script>
<template>
  <section class="sc-whatson-event-list">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>
