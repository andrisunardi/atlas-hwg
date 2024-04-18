<script setup lang="ts">
import {
  hotelPartnersBannerData,
  hotelListData,
} from "@/data/beach-club/hotel-partners"

const _controller = useHotel()
const _page = usePage()

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "hotel-partners")
  pagedata.value = getPage

  _controller.getHotel()
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHotelpartnersBanner
      v-if="pagedata"
      :data="hotelPartnersBannerData(pagedata)"
    />
    <PagesHotelpartnersListHotel :data="hotelListData(_controller)" />
  </div>
</template>
