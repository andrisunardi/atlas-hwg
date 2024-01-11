<script setup lang="ts">
import { whatsonBannerData, whatsonEventData } from "@/data/beach-club/whats-on"
</script>

<template>
  <div>
    <AntiSeo title="Whats On Atlas?" />
    <PagesWhatsonBanner :data="whatsonBannerData()" />
    <PagesWhatsonEventList :data="whatsonEventData()" />
  </div>
</template>
