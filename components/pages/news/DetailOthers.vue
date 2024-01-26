<script setup lang="ts">
import { dataLayer } from "@/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const clickCard = (data: any) => {
  dataLayer({
    event: "click_news",
    content_title: "content masih dummy",
    content_date: "content masih dummy",
  })
}
</script>
<template>
  <section :class="data.args.sectionName">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
