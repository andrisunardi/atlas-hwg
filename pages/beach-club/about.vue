<script setup lang="ts">
import {
  aboutBannerData,
  aboutEntertainmentData,
  aboutExperienceData,
  about360MapData,
  aboutCollaborateData,
} from "@/data/beach-club/about"
</script>

<template>
  <div>
    <AntiSeo title="About" />
    <PagesAboutBanner :data="aboutBannerData()" />
    <PagesAboutEntertainmentDestination :data="aboutEntertainmentData()" />
    <PagesAboutExperienceView :data="aboutExperienceData()" />
    <PagesAboutMap :data="about360MapData()" />
    <PagesAboutCollaborate :data="aboutCollaborateData()" />
    <PagesAboutPartOf />
  </div>
</template>

<style></style>
