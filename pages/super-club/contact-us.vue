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

useSeoMeta({
  title: pagedata.meta_title,
  description: pagedata.meta_description,
})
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
