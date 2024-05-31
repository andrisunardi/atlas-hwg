<script setup lang="ts">
import { hotelcontactUsData } from "@/data/beach-club/hotel-partners"

definePageMeta({
  layout: "default-alt",
})

useSeoMeta({
  title: "Contact Us | Atlas Beach Fest",
})

const _page = usePage()

const pagedata = await _page.getPage(
  BEACH_CLUB_OUTLET_ID,
  "hotel-partners-contact-us"
)
</script>
<template>
  <div>
    <PagesHotelpartnersHotelForm
      v-if="pagedata"
      :data="hotelcontactUsData(pagedata)"
      :outlet_id="BEACH_CLUB_OUTLET_ID"
    />
  </div>
</template>

<style></style>
