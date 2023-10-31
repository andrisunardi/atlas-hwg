<script setup lang="ts">
import {
  homeBannerData,
  homeEventsData,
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

definePageMeta({
  layout: "light",
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="homeEventsData(_controller)" />
    <PagesHomeSpecialOffers :data="homeOffersData()" />
    <PagesHomeRsvp :data="homeRsvpData()" />
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <PagesHomeGallery :data="homeGalleryData()" />
  </div>
</template>

<style></style>
