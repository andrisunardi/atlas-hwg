<script setup lang="ts">
import {
  partnershipBannerData,
  partnershipCollaborateData,
  partnershipContactData,
} from "@/data/super-club/partnership"

definePageMeta({
  layout: "dark",
})

const _page = usePage()

const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "partnership")
const partnershipdata = await _page.getPartnership(NIGHT_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata.meta_title,
  description: pagedata.meta_description,
})
</script>

<template>
  <div>
    <PagesPartnershipBanner
      v-if="pagedata"
      :data="partnershipBannerData(pagedata)"
    />
    <PagesAboutCollaborate
      v-if="partnershipdata"
      :data="partnershipCollaborateData(partnershipdata)"
    />
    <PagesPartnershipContact :data="partnershipContactData()" />
  </div>
</template>
