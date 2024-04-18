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
const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "about")
  pagedata.value = getPage
})

console.log("pagedata", pagedata)
</script>

<template>
  <div>
    <AntiSeo title="About | Atlas Beach Fest" />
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
