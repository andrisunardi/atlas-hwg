<script setup lang="ts">
import { homeBannerData } from "@/data/beach-fest"

const _controller = useHome()

onMounted(() => {
  _controller.getFeatured()
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="homeBannerData()" />
    <PagesHomeAbout />
    <PagesHomeUpcomingEvents :data="_controller" />
    <PagesHomeSpecialOffers />
    <!-- <PagesHomeSofasDaybedsVenues /> -->
    <PagesHomeRsvp />
    <PagesHomeGallery />
  </div>
</template>

<style></style>
