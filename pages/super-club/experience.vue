<script setup lang="ts">
import { hotelPartnersBannerData } from "@/data/super-club/hotel-partners"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHotelpartnersBanner :data="hotelPartnersBannerData()" />
    <PagesHotelpartnersListHotel />
  </div>
</template>
