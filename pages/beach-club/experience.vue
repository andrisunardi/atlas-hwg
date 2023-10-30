<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
  experienceSocialHubsData,
} from "@/data/beach-club/experience"
</script>

<template>
  <div>
    <AntiSeo />
    <PagesExperienceBanner :data="experienceBannerData()" />
    <PagesExperienceListExperience :data="experienceListData()" />
    <PagesExperienceSocialHubs :data="experienceSocialHubsData()" />
  </div>
</template>
