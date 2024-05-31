<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
} from "@/data/super-club/experience"

definePageMeta({
  layout: "dark",
})

useSeoMeta({
  title: "Sofa | Atlas Beach Fest",
})

const _section = useSection()
const _page = usePage()
const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "experience")
const sectionData = await _section.getSection(NIGHT_CLUB_OUTLET_ID)
</script>

<template>
  <div>
    <div class="py-5" />
    <PagesExperienceBanner
      v-if="pagedata"
      :data="experienceBannerData(pagedata)"
    />
    <PagesExperienceListExperience :data="experienceListData(sectionData)" />
  </div>
</template>
