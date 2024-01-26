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
    <div class="py-5" />
    <PagesExperienceBanner :data="experienceBannerData()" />
    <PagesExperienceListExperience :data="experienceListData()" />
  </div>
</template>
