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
</script>
<template>
  <div>
    <AntiSeo title="Contact Us | Atlas Beach Fest" />
    <PagesContactusHeader
      :data="contactUsHeaderData()"
      :outlet_id="BEACH_CLUB_OUTLET_ID"
    />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram :data="contactUsInstagramData()" />
    <PagesContactusSocials :data="contactUsListData()" />
  </div>
</template>

<style></style>
