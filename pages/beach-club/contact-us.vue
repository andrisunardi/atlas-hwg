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
const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "contact-us")

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>
<template>
  <div>
    <h1 class="d-none">CONTACT US - ATLAS BEACH CLUB BALI</h1>
    <PagesContactusHeader
      v-if="pagedata"
      :data="contactUsHeaderData(pagedata)"
    />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram :data="contactUsInstagramData()" />
    <PagesContactusSocials :data="contactUsListData()" />
  </div>
</template>

<style></style>
