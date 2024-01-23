<script setup lang="ts">
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"
import { newsBannerData, newsListData } from "@/data/beach-club/news"

const newsStore = useNews()

onMounted(() => {
  newsStore.getAllNews(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="News | Atlas Beach Fest" />
    <PagesNewsBanner :data="newsBannerData()" />
    <PagesNewsForYou :data="newsListData(newsStore.displayNews)" />
  </div>
</template>
