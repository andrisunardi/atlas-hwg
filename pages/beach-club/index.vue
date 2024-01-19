<script setup lang="ts">
import {
  homeBannerData,
  homeEventsData,
  homeOffersData,
  homeRsvpData,
  homeMapData,
  homeGalleryData,
  homeAccessData,
  homeMenuData,
} from "@/data/beach-club"

// Store
const store = useEvents()

onMounted(() => {
  store.getAllEvents("featured")
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner id-scroll="event" :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="homeEventsData(store)" />
    <PagesHomeSpecialOffers :data="homeOffersData()" />
    <PagesHomeRsvp :data="homeRsvpData()" />
    <PagesAboutMap :data="homeMapData()" />
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>

<style></style>
