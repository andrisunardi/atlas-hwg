<script setup lang="ts">
import { experienceBannerData } from "@/data/super-club/experience"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesExperienceBanner :data="experienceBannerData()" />
    <PagesExperienceListHotel />
  </div>
</template>
data/super-club/experience
