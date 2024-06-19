<script setup lang="ts">
import { hotelcontactUsData } from "@/data/beach-club/hotel-partners"

const _page = usePage()

const pagedata = await _page.getPage(
  BEACH_CLUB_OUTLET_ID,
  "hotel-partners-contact-us"
)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>
<template>
  <div>
    <PagesHotelpartnersHotelForm
      v-if="pagedata"
      :data="hotelcontactUsData(pagedata)"
    />
  </div>
</template>

<style></style>
