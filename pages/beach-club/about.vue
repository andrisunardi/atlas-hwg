<script setup lang="ts">
import {
  aboutBannerData,
  aboutEntertainmentData,
  aboutGalleryData,
  aboutExperienceData,
  about360MapData,
  aboutCollaborateData,
  aboutDescriptionData,
} from "@/data/beach-club/about"

const _page = usePage()
const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "about")

useSeoMeta({
  title: pagedata.meta_title,
  description: pagedata.meta_description,
})
</script>

<template>
  <div>
    <PagesAboutBanner v-if="pagedata" :data="aboutBannerData(pagedata)" />
    <PagesAboutDescription
      :data="aboutDescriptionData()"
      :outlet_id="BEACH_CLUB_OUTLET_ID"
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
