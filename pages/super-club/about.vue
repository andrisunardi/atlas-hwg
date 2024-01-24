<script setup lang="ts">
import {
  aboutBannerData,
  about360MapData,
  aboutGalleryData,
  aboutCollaborateData,
  aboutEntertainmentData,
} from "@/data/super-club/about"

definePageMeta({
  layout: "dark",
})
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
