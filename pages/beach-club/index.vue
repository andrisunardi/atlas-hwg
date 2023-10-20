<template>
  <div>
    <AntiSeo />
    <PagesBeachClubBanner :data="homeBannerData" />
    <PagesBeachClubUpcomingEvents />
    <PagesBeachClubSpecialOffers />
    <!-- <PagesBeachClubSofasDaybedsVenues /> -->
    <PagesBeachClubRsvp />
    <PagesBeachClubGallery />
  </div>
</template>

<script setup lang="ts">
import homeBannerData from "@/components/data/home/Banner.json"
</script>

<style></style>
