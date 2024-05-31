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


useSeoMeta({
  title: "Contact Us | Atlas Beach Fest",
})

const _page = usePage()
const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "contact-us")
</script>
<template>
  <div>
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
