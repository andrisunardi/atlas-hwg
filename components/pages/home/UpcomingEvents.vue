<script setup lang="ts">
import data from "../../data/home/UpcomingEvents.json"
</script>
<template>
  <section class="sc-home-upcoming-events">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>