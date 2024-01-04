<script setup lang="ts">
import {
  partnershipBannerData,
  partnershipCollaborateData,
  partnershipContactData,
} from "@/data/super-club/partnership"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <PagesPartnershipBanner :data="partnershipBannerData()" />
    <PagesAboutCollaborate :data="partnershipCollaborateData()" />
    <PagesPartnershipContact :data="partnershipContactData()" />
  </div>
</template>
