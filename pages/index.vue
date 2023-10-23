<script setup lang="ts">
import { homeBannerData } from "@/data/beach-fest"
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="homeBannerData()" />
    <PagesHomeAbout />
    <PagesHomeUpcomingEvents />
    <PagesHomeSpecialOffers />
    <!-- <PagesHomeSofasDaybedsVenues /> -->
    <PagesHomeRsvp />
    <PagesHomeGallery />
  </div>
</template>

<style></style>
