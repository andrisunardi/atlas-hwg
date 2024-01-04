<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
} from "@/data/super-club/experience"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesExperienceBanner :data="experienceBannerData()" />
    <PagesExperienceListExperience :data="experienceListData()" />
  </div>
</template>
