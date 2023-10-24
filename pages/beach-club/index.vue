<script setup lang="ts">
import {
  homeBannerData,
  homeOffersData,
  homeRsvpData,
  homeGalleryData,
  homeAccessData,
  homeMenuData,
} from "@/data/beach-club"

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
    <PagesHomeSpecialOffers :data="homeOffersData()" />
    <PagesHomeRsvp :data="homeRsvpData()" />
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <PagesHomeGallery :data="homeGalleryData()" />
  </div>
</template>

<style></style>
