<script setup lang="ts">
import {
  aboutBannerData,
  aboutExperienceData,
  about360MapData,
  aboutCollaborateData,
} from "@/data/super-club/about"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo title="About" />
    <PagesAboutBanner :data="aboutBannerData()" />
    <!-- <PagesAboutEntertainmentDestination /> -->
    <PagesAboutExperienceView :data="aboutExperienceData()" />
    <PagesAboutMap :data="about360MapData()" />
    <PagesAboutCollaborate :data="aboutCollaborateData()" />
    <PagesAboutPartOf />
  </div>
</template>

<style></style>
