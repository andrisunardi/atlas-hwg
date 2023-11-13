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
        <p>
          {{ data.args.bottomText }}
        </p>
      </div>
    </div>
  </section>
</template>

<style></style>
