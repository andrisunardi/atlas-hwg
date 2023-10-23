<script setup lang="ts">
import { homeBannerData } from "@/data/beach-club"

const _controller = useHome()

onMounted(() => {
  _controller.getFeatured()
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="homeBannerData()" />
    <!-- <PagesHomeAbout /> -->
    <PagesHomeUpcomingEvents :data="_controller" />
    <PagesHomeSpecialOffers />
    <!-- <PagesHomeSofasDaybedsVenues /> -->
    <PagesHomeRsvp />
    <PagesHomeMenu />
    <PagesHomeAccess />
    <PagesHomeGallery />
  </div>
</template>

<style></style>
