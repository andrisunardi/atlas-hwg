<script setup lang="ts">
import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"

import {
  homeBannerData,
  homeEventsData,
  homeMenuData,
  homeRsvpData,
  homeMapData,
  homeAccessData,
  homeGalleryData,
} from "@/data/super-club"

definePageMeta({
  layout: "dark",
})

const _controller = useEvents()

onMounted(() => {
  _controller.getFeatured(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner id-scroll="event" :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="homeEventsData(_controller)" />
    <PagesHomeRsvp :data="homeRsvpData()" theme="dark" />
    <PagesAboutMap :data="homeMapData()" />
    <PagesHomeMenu :data="homeMenuData()" />
    <PagesHomeAccess :data="homeAccessData()" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>
