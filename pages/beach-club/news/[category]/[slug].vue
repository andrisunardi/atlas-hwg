<script setup lang="ts">
import { NewsOthersData } from "@/data/beach-club/news-detail"

definePageMeta({
  layout: "default-alt",
})

const router = useRoute()
const newsStore = useNews()

onMounted(() => {
  let slug = router.params.slug.toString()
  newsStore.getNewsDetail(slug)

  console.log("newsStore", newsStore)
})
</script>
<template>
  <div>
    <AntiSeo
      title="SANDIAGA UNO DECLARES ATLAS BEACH BEST AS THE LARGEST CLUB IN THE WORLD "
    />
    <PagesNewsDetailMain :data="newsStore.selectedNews[0]" />
    <PagesNewsDetailOthers :data="NewsOthersData()" />
  </div>
</template>
