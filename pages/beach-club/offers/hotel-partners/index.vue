<script setup lang="ts">
import {
  hotelPartnersBannerData,
  hotelListData,
} from "@/data/beach-club/hotel-partners"

const _controller = useHotel()
const _page = usePage()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "hotel-partners")
const hoteList = await _controller.getHotel()

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <PagesHotelpartnersBanner
      v-if="pagedata"
      :data="hotelPartnersBannerData(pagedata)"
    />
    <PagesHotelpartnersListHotel :data="hotelListData(hoteList)" />
  </div>
</template>
