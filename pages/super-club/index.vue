<script setup lang="ts">
import {
  homeBannerData,
  homeMenuData,
  homeRsvpData,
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
    <PagesHomeBanner :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="_controller" />
    <PagesHomeRsvp :data="homeRsvpData()" theme="dark" />
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <PagesHomeGallery :data="homeGalleryData()" />
  </div>
</template>
