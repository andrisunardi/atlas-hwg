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

onMounted(async () => {
  await _section.getSection(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo />
    <div class="py-5" />
    <PagesExperienceBanner :data="experienceBannerData()" />
    <PagesExperienceListExperience :data="experienceListData(_section)" />
    <PagesExperienceSocialHubs :data="experienceSocialHubsData()" />
  </div>
</template>
