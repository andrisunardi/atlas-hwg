<script setup lang="ts">
import {
  homeBannerData,
  homeEventsData,
  homeOffersData,
  homeRsvpData,
  homeGalleryData,
} from "@/data/beach-fest"

const _controller = useHome()

onMounted(() => {
  _controller.getFeatured()
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner id-scroll="home-about" :data="homeBannerData()" />
    <PagesHomeAbout />
    <PagesHomeUpcomingEvents :data="homeEventsData(_controller)" />
    <PagesHomeSpecialOffers :data="homeOffersData()" />
    <!-- <PagesHomeSofasDaybedsVenues /> -->
    <PagesHomeRsvp :data="homeRsvpData()" />
    <PagesHomeGallery :data="homeGalleryData()" />
  </div>
</template>

<style></style>
