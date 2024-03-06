<script setup lang="ts">
import {
  aboutBannerData,
  about360MapData,
  aboutGalleryData,
  aboutCollaborateData,
  aboutEntertainmentData,
  aboutDescriptionData,
} from "@/data/super-club/about"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo title="About | Atlas Beach Fest" />
    <PagesAboutBanner :data="aboutBannerData()" />
    <PagesAboutDescription
      :data="aboutDescriptionData()"
      :outlet_id="NIGHT_CLUB_OUTLET_ID"
    />
    <PagesAboutEntertainmentDestination :data="aboutEntertainmentData()" />
    <PagesAboutGallery :data="aboutGalleryData()" />
    <!-- <PagesAboutExperienceView :data="aboutExperienceData()" /> -->
    <!-- <PagesAboutMap :data="about360MapData()" /> -->
    <PagesAboutCollaborate :data="aboutCollaborateData()" />
    <PagesAboutPartOf />
  </div>
</template>

<style></style>
