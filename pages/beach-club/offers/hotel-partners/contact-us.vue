<script setup lang="ts">
import { hotelcontactUsData } from "@/data/beach-club/hotel-partners"

definePageMeta({
  layout: "default-alt",
})

const _page = usePage()

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(
    BEACH_CLUB_OUTLET_ID,
    "hotel-partners-contact-us"
  )
  pagedata.value = getPage
})
</script>
<template>
  <div>
    <AntiSeo title="Contact Us | Atlas Beach Fest" />
    <PagesHotelpartnersHotelForm
      v-if="pagedata"
      :data="hotelcontactUsData(pagedata)"
      :outlet_id="BEACH_CLUB_OUTLET_ID"
    />
  </div>
</template>

<style></style>
