<script setup lang="ts">
import {
  hotelPartnersBannerData,
  hotelListData,
} from "@/data/beach-club/hotel-partners"

const _controller = useHotel()

onMounted(async () => {
  await _controller.getHotel()
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHotelpartnersBanner :data="hotelPartnersBannerData()" />
    <PagesHotelpartnersListHotel :data="hotelListData(_controller)" />
  </div>
</template>
