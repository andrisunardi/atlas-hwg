<script setup lang="ts">
import { hotelcontactUsData } from "@/data/beach-club/hotel-partners"

definePageMeta({
  layout: "default-alt",
})
</script>
<template>
  <div>
    <AntiSeo title="Contact Us | Atlas Beach Fest" />
    <PagesContactusHeader
      :data="hotelcontactUsData()"
      :outlet_id="BEACH_CLUB_OUTLET_ID"
    />
  </div>
</template>

<style></style>
