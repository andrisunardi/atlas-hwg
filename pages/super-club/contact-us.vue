<script setup lang="ts">
import {
  contactUsHeaderData,
  contactUsLocationData,
  contactUsInstagramData,
  contactUsListData,
} from "@/data/super-club/contact-us"

definePageMeta({
  layout: "dark-alt",
})

const _page = usePage()
const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "contact-us")
</script>
<template>
  <div>
    <AntiSeo title="Contact Us | Atlas Beach Fest" />
    <PagesContactusHeader
      v-if="pagedata"
      :data="contactUsHeaderData(pagedata)"
      :outlet_id="NIGHT_CLUB_OUTLET_ID"
    />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram :data="contactUsInstagramData()" />
    <PagesContactusSocials :data="contactUsListData()" />
  </div>
</template>

<style></style>
