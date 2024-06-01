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

useSeoMeta({
  title: "About | Atlas Beach Fest",
})


const _page = usePage()
const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "about")
</script>

<template>
  <div>
    <PagesAboutBanner v-if="pagedata" :data="aboutBannerData(pagedata)" />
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
