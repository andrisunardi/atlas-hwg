<script setup lang="ts">
import {
  hotelPartnersBannerData,
  hotelPartnersSocialHubsData,
} from "@/data/beach-club/hotel-partners"
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHotelpartnersBanner :data="hotelPartnersBannerData()" />
    <PagesHotelpartnersListHotel />
    <PagesHotelpartnersSocialHubs :data="hotelPartnersSocialHubsData()" />
  </div>
</template>
