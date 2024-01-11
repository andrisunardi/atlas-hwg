<script setup lang="ts">
import { whatsonBannerData, whatsonEventData } from "@/data/super-club/whats-on"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo title="Whats On Atlas?" />
    <PagesWhatsonBanner :data="whatsonBannerData()" />
    <PagesWhatsonEventList :data="whatsonEventData()" />
  </div>
</template>
