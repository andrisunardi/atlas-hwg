<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>
<template>
  <section class="sc-privateevents-wedding-sunset">
    <SectionCover v-bind="data"> </SectionCover>
    <div class="cover-bottom">
      <div class="container">
        <span>
          {{ data.args.bottomText }}
        </span>
      </div>
    </div>
  </section>
</template>

<style></style>
