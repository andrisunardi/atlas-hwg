<script setup lang="ts">
import {
  weddingAtAtlasBannerData,
  weddingAtAtlasIntimateData,
  weddingAtAtlasSunsetData,
  weddingAtAtlasContactData,
} from "@/data/beach-club/wedding-at-atlas"

useSeoMeta({
  title: "Wedding at Atlas | Atlas Beach Fest",
})
</script>

<template>
  <div>
    <PagesPrivateEventsWeddingBanner :data="weddingAtAtlasBannerData()" />
    <PagesPrivateEventsWeddingIntimate :data="weddingAtAtlasIntimateData()" />
    <PagesPrivateEventsWeddingSunset :data="weddingAtAtlasSunsetData()" />
    <PagesPrivateEventsWeddingContact :data="weddingAtAtlasContactData()" />
  </div>
</template>
