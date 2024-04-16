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

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPartnership(NIGHT_CLUB_OUTLET_ID)

  pagedata.value = getPage
})
</script>

<template>
  <div>
    <PagesPartnershipBanner :data="partnershipBannerData()" />
    <PagesAboutCollaborate :data="partnershipCollaborateData(pagedata)" />
    <PagesPartnershipContact :data="partnershipContactData()" />
  </div>
</template>
