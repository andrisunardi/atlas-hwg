<script setup lang="ts">
import {
  homeBannerData,
  homeEventsData,
  homeMenuData,
  homeRsvpData,
  homeMapData,
  homeAccessData,
  homeGalleryData,
} from "@/data/super-club"

definePageMeta({
  layout: "dark",
})

const _controller = useHome()

onMounted(() => {
  _controller.getFeatured()
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner id-scroll="event" :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="homeEventsData(_controller)" />
    <PagesHomeRsvp :data="homeRsvpData()" theme="dark" />
    <PagesAboutMap :data="homeMapData()" />
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>
