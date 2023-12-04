<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>
<template>
  <section :class="data.args.sectionName">
    <SectionGeneral v-bind="data" />
  </section>
</template>

<style></style>
