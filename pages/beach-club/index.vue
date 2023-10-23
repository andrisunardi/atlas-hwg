<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="homeBannerData" />
    <PagesHomeUpcomingEvents />
    <PagesHomeSpecialOffers />
    <PagesHomeRsvp />
    <PagesHomeMenu />
    <PagesHomeGallery />
  </div>
</template>

<script setup lang="ts">
import homeBannerData from "@/components/data/home/Banner.json"
</script>

<style></style>
