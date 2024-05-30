<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const listTab = [
  { name: "All", target: 0 },
  { name: "Press Release", target: 125 },
  { name: "Article", target: 132 },
]

const listSEO = [
  { id: 6289, event: "View_Banner_1D" },
  { id: 6290, event: "View_Banner_Daybed" },
  { id: 7109, event: "View_Banner_Floating" },
  { id: 7110, event: "View_Banner_Slaycation" },
  { id: 6211, event: "View_Banner_HappyHour" },
  { id: 6295, event: "View_Banner_NYE" },
  { id: 7885, event: "View_Banner_Banquet" },
  { id: 6289, event: "View_Banner_1D" },
]

const router = useRoute()

onMounted(() => {
  listSEO.forEach((el) => {
    const getElement = document.querySelector(`.wp-image-${el.id}`)
    getElement?.addEventListener("click", () => {
      dataLayer({
        event: el.event,
      })
    })
  })
})
</script>
<template>
  <section class="sc-news-detail-main py-main">
    <div class="container">
      <AntiBreadcrumb class="pt-5 pb-3" :path="router.path" />
    </div>
    <div class="container pt-sm-down-5 mw-lg">
      <AntiImage
        v-if="data?.thumbnail"
        :src="data?.thumbnail"
        class="img-fluid news-detail-main__cover"
      />
      <h1 v-if="data?.title" :class="['news-detail-main__title']">
        {{ data?.title }}
      </h1>
      <p :class="['news-detail-main__label']">
        {{ listTab.find((x) => x.target === data?.categories)?.name }} •
        <span v-if="data?.date">{{ data?.date }}</span>
      </p>
      <div
        v-if="data?.content"
        class="news-detail-main__content"
        v-html="data?.content"
      />
    </div>
  </section>
</template>

<style></style>
