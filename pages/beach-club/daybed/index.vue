<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
  experienceSocialHubsData,
} from "@/data/beach-club/experience"

definePageMeta({
  layout: "default-alt",
})

useSeoMeta({
  title: "Daybed | Atlas Beach Fest",
})

const _section = useSection()
const _page = usePage()
const _controller = useExperience()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "experience")
const sectionData = await _section.getSection(BEACH_CLUB_OUTLET_ID)
const publicSpaceData = await _controller.getListPublicSpace(
  BEACH_CLUB_OUTLET_ID
)
</script>

<template>
  <div>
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
