<script setup lang="ts">
import {
  weddingAtAtlasBannerData,
  weddingAtAtlasIntimateData,
  weddingAtAtlasSunsetData,
  weddingAtAtlasContactData,
} from "@/data/beach-club/wedding-at-atlas"

const _page = usePage()
const document = await _page.getDocument("wedding-package")

useSeoMeta({
  title: "Wedding at Atlas | Atlas Beach Fest",
})
</script>

<template>
  <div>
    <PagesPrivateEventsWeddingBanner
      v-if="document"
      :data="weddingAtAtlasBannerData(document?.file_url)"
    />
    <PagesPrivateEventsWeddingIntimate :data="weddingAtAtlasIntimateData()" />
    <PagesPrivateEventsWeddingSunset :data="weddingAtAtlasSunsetData()" />
    <PagesPrivateEventsWeddingContact :data="weddingAtAtlasContactData()" />
  </div>
</template>
