<script setup lang="ts">
import { useGlobalStore } from "@/store/global"
import { NewsOthersData } from "@/data/super-club/news-detail"
import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"

const newsStore = useNews()

onMounted(() => {
  newsStore.getAllNews(NIGHT_CLUB_OUTLET_ID)
})

definePageMeta({
  layout: "dark",
})
</script>
<template>
  <div>
    <AntiSeo
      :title="newsStore.selectedNews[0].seo.title"
      :description="newsStore.selectedNews[0].seo.description"
      :image="newsStore.selectedNews[0].seo.image"
    />
    <PagesNewsDetailMain :data="newsStore.selectedNews[0]" />
    <PagesNewsDetailOthers :data="NewsOthersData()" />
  </div>
</template>
