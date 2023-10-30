<script setup lang="ts">
import { newsBannerData, newsListData } from "@/data/beach-club/news"
</script>

<template>
  <div>
    <AntiSeo title="News | Atlas Beach Club" />
    <PagesNewsBanner :data="newsBannerData()" />
    <PagesNewsForYou :data="newsListData()" />
  </div>
</template>
