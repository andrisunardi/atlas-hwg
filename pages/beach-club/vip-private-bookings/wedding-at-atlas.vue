<script setup lang="ts">
import {
  weddingAtAtlasBannerData,
  weddingAtAtlasIntimateData,
  weddingAtAtlasSunsetData,
  weddingAtAtlasContactData,
} from "@/data/beach-club/wedding-at-atlas"
</script>

<template>
  <div>
    <AntiSeo title="Wedding at Atlas | Atlas Beach Fest" />
    <PagesPrivateEventsWeddingBanner :data="weddingAtAtlasBannerData()" />
    <PagesPrivateEventsWeddingIntimate :data="weddingAtAtlasIntimateData()" />
    <PagesPrivateEventsWeddingSunset :data="weddingAtAtlasSunsetData()" />
    <PagesPrivateEventsWeddingContact :data="weddingAtAtlasContactData()" />
  </div>
</template>
