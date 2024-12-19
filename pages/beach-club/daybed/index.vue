<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
  experienceSocialHubsData,
} from "@/data/beach-club/experience"

definePageMeta({
  layout: "default-alt",
})

const _section = useSection()
const _page = usePage()
const _controller = useExperience()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "daybed")
const sectionData = await _section.getSection(BEACH_CLUB_OUTLET_ID)
const publicSpaceData = await _controller.getListPublicSpace(
  BEACH_CLUB_OUTLET_ID
)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <h1 class="d-none">SOFA & DAYBED AT ATLAS BEACH CLUB BALI</h1>
    <div class="py-5" />
    <PagesExperienceBanner
      v-if="pagedata"
      :data="experienceBannerData(pagedata)"
    />
    <PagesExperienceListExperience :data="experienceListData(sectionData)" />
    <PagesExperienceSocialHubs
      :data="experienceSocialHubsData(publicSpaceData)"
    />
  </div>
</template>
