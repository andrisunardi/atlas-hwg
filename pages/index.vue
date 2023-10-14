<script setup lang="ts">
import homeBannerData from "@/components/data/home/Banner.json"
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="homeBannerData" />
    <PagesHomeAbout />
    <PagesHomeUpcomingEvents />
    <PagesHomeSpecialOffers />
    <!-- <PagesHomeSofasDaybedsVenues /> -->
    <PagesHomeRsvp />
    <PagesHomeGallery />
  </div>
</template>

<style></style>
