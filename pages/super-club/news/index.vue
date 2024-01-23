<script setup lang="ts">
import { newsBannerData, newsListData } from "@/data/super-club/news"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo title="News | Atlas Beach Fest" />
    <PagesNewsBanner :data="newsBannerData()" />
    <PagesNewsForYou :data="newsListData()" />
  </div>
</template>
