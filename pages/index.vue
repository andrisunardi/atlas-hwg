<script setup lang="ts">
// import homeBannerData from "@/components/data/home/Banner.json"
import { homeBannerData } from "@/data/beach-fest"

const bannerData = homeBannerData()
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="bannerData" />
    <PagesHomeAbout />
    <PagesHomeUpcomingEvents />
    <PagesHomeSpecialOffers />
    <!-- <PagesHomeSofasDaybedsVenues /> -->
    <PagesHomeRsvp />
    <PagesHomeGallery />
  </div>
</template>

<style></style>
