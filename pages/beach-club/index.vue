<script setup lang="ts">
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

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

const _event = useEvents()
const _section = useSection()

onMounted(async () => {
  await _section.getSection(BEACH_CLUB_OUTLET_ID)
  await _event.getFeatured(BEACH_CLUB_OUTLET_ID)
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner id-scroll="event" :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="homeEventsData(_event)" />
    <PagesHomeSpecialOffers :data="homeOffersData()" />
    <PagesHomeRsvp :data="homeRsvpData(_section)" />
    <!-- <PagesAboutMap :data="homeMapData()" /> -->
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>

<style></style>
