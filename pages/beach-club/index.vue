<script setup lang="ts">
import {
  homeBannerData,
  homeEventsData,
  homeOffersData,
  homeRsvpData,
  homeMapData,
  // homeGalleryData,
  homeAccessData,
  homeMenuData,
} from "@/data/beach-club"

const _controller = useEvents()

onMounted(() => {
  _controller.getFeatured()
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner id-scroll="event" :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="homeEventsData(_controller)" />
    <PagesHomeSpecialOffers :data="homeOffersData()" />
    <PagesHomeRsvp :data="homeRsvpData()" />
    <PagesAboutMap :data="homeMapData()" />
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>

<style></style>
