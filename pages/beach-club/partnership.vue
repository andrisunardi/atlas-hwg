<script setup lang="ts">
import {
  partnershipBannerData,
  partnershipCollaborateData,
  partnershipContactData,
} from "@/data/beach-club/partnership"

const _page = usePage()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "partnership")
const partnershipdata = await _page.getPartnership(BEACH_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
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
