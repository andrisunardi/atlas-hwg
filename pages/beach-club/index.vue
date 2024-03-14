<script setup lang="ts">
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

import {
  homeBannerData,
  homeEventsData,
  homeOffersData,
  homeRsvpData,
  // homeMapData,
  // homeGalleryData,
  homeAccessData,
  homeMenuData,
} from "@/data/beach-club"

const _home = useHome()
const _event = useEvents()
const _section = useSection()
const _offer = useOffers()
const _menu = useMenu()

onMounted(() => {
  _home.getDayPass(BEACH_CLUB_OUTLET_ID)
  _section.getSection(BEACH_CLUB_OUTLET_ID)
  _event.getFeatured(BEACH_CLUB_OUTLET_ID)
  _offer.getFeatured(BEACH_CLUB_OUTLET_ID)
  _menu.getMenuFeatured(BEACH_CLUB_OUTLET_ID)
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner id-scroll="event" :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="homeEventsData(_event)" />
    <PagesHomeSpecialOffers :data="homeOffersData(_offer)" />
    <PagesHomeRsvp :data="homeRsvpData(_section)" />
    <!-- <PagesAboutMap :data="homeMapData()" /> -->
    <PagesHomeMenu :data="homeMenuData(_menu)" />
    <PagesHomeAccess :data="homeAccessData(_home.dayPass)" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>

<style></style>
