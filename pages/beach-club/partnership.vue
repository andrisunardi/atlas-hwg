<script setup lang="ts">
import {
  partnershipBannerData,
  partnershipCollaborateData,
  partnershipContactData,
} from "@/data/beach-club/partnership"
</script>

<template>
  <div>
    <PagesPartnershipBanner :data="partnershipBannerData()" />
    <PagesAboutCollaborate :data="partnershipCollaborateData()" />
    <PagesPartnershipContact :data="partnershipContactData()" />
  </div>
</template>
