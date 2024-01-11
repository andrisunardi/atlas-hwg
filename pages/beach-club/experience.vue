<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
  experienceSocialHubsData,
} from "@/data/beach-club/experience"

definePageMeta({
  layout: "default-alt",
})
</script>

<template>
  <div>
    <AntiSeo />
    <div class="py-5" />
    <PagesExperienceBanner :data="experienceBannerData()" />
    <PagesExperienceListExperience :data="experienceListData()" />
    <PagesExperienceSocialHubs :data="experienceSocialHubsData()" />
  </div>
</template>
