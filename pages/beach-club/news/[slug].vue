<script setup lang="ts">
// import { NewsOthersData } from "@/data/beach-club/news-detail"

definePageMeta({
  layout: "default-alt",
})

const router = useRoute()
const newsStore = useNews()

onMounted(() => {
  let slug = router.params.slug.toString()
  newsStore.getNewsDetail(slug)
})
</script>
<template>
  <div>
    <AntiSeo
      :title="newsStore.selectedNews[0]?.seo?.title"
      :description="newsStore.selectedNews[0]?.seo?.description"
      :image="newsStore.selectedNews[0]?.seo?.image"
    />
    <PagesNewsDetailMain :data="newsStore.selectedNews[0]" />
    <!-- <PagesNewsDetailOthers :data="NewsOthersData()" /> -->
  </div>
</template>
