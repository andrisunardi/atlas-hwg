<script setup lang="ts">
import {
  partnershipBannerData,
  partnershipCollaborateData,
  partnershipContactData,
} from "@/data/beach-club/partnership"

const _page = usePage()

const pagedata = ref(null)
const partnershipdata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "partnership")
  const getPartnership = await _page.getPartnership(BEACH_CLUB_OUTLET_ID)

  pagedata.value = getPage
  partnershipdata.value = getPartnership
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
