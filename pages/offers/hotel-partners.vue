<script setup lang="ts">
import { hotelPartnersBannerData } from "@/data/beach-fest/hotel-partners"
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHotelpartnersBanner :data="hotelPartnersBannerData()" />
    <PagesHotelpartnersListHotel />
  </div>
</template>
