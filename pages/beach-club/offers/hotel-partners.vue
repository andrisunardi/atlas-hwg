<script setup lang="ts">
import {
  hotelPartnersBannerData,
  hotelListData,
} from "@/data/beach-club/hotel-partners"
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHotelpartnersBanner :data="hotelPartnersBannerData()" />
    <PagesHotelpartnersListHotel :data="hotelListData()" />
  </div>
</template>
