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

useSeoMeta({
  title: "Contact Us | Atlas Beach Fest",
})


const _page = usePage()
const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "contact-us")
</script>
<template>
  <div>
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
