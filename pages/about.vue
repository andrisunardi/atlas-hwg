<script setup lang="ts">
import {
  aboutBannerData,
  // aboutExperienceData,
  aboutGalleryData,
  about360MapData,
  aboutBeachClubNightClubData,
  aboutCollaborateData,
  aboutEntertainmentData,
} from "@/data/beach-fest/about"
</script>

<template>
  <div>
    <AntiSeo title="About" />
    <PagesAboutBanner :data="aboutBannerData()" />
    <PagesAboutEntertainmentDestination :data="aboutEntertainmentData()" />
    <PagesAboutGallery :data="aboutGalleryData()" />
    <!-- <PagesAboutExperienceView :data="aboutExperienceData()" /> -->
    <PagesAboutMap :data="about360MapData()" />
    <PagesAboutBeachClubNightClub :data="aboutBeachClubNightClubData()" />
    <PagesAboutCollaborate :data="aboutCollaborateData()" />
    <PagesAboutPartOf />
  </div>
</template>

<style></style>
