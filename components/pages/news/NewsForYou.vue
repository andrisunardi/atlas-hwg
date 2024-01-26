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
    content_title: data.title,
  })
}
</script>
<template>
  <section class="sc-news-news-for-you">
    <SectionGeneral
      v-bind="data"
      :onClick="clickCard"
      :viewDataLayer="
        () => dataLayer({ event: 'view_news', content_title: data.title })
      "
    />
  </section>
</template>

<style></style>
