<script setup lang="ts">
import {
  hotelPartnersBannerData,
  hotelListData,
} from "@/data/beach-fest/hotel-partners"
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHotelpartnersBanner :data="hotelPartnersBannerData()" />
    <PagesHotelpartnersListHotel :data="hotelListData()" />
  </div>
</template>
