<script setup lang="ts">
import {
  contactUsHeaderData,
  contactUsLocationData,
  contactUsInstagramData,
  contactUsListData,
} from "@/data/beach-club/contact-us"

definePageMeta({
  layout: "default-alt",
})

const _page = usePage()
const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "contact-us")
  pagedata.value = getPage
})
</script>
<template>
  <div>
    <AntiSeo title="Contact Us | Atlas Beach Fest" />
    <PagesContactusHeader
      v-if="pagedata"
      :data="contactUsHeaderData(pagedata)"
      :outlet_id="BEACH_CLUB_OUTLET_ID"
    />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram :data="contactUsInstagramData()" />
    <PagesContactusSocials :data="contactUsListData()" />
  </div>
</template>

<style></style>
