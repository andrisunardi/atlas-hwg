<script setup lang="ts">
import {
  aboutBannerData,
  aboutEntertainmentData,
  aboutGalleryData,
  aboutExperienceData,
  about360MapData,
  aboutCollaborateData,
} from "@/data/beach-club/about"
</script>

<template>
  <div>
    <AntiSeo title="About | Atlas Beach Fest" />
    <PagesAboutBanner :data="aboutBannerData()" />
    <PagesAboutEntertainmentDestination :data="aboutEntertainmentData()" />
    <PagesAboutGallery :data="aboutGalleryData()" />
    <!-- <PagesAboutExperienceView :data="aboutExperienceData()" /> -->
    <PagesAboutMap :data="about360MapData()" />
    <PagesAboutCollaborate :data="aboutCollaborateData()" />
    <PagesAboutPartOf />
  </div>
</template>

<style></style>
