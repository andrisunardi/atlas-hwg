<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
} from "@/data/super-club/experience"

definePageMeta({
  layout: "dark",
})

const _section = useSection()

onMounted(async () => {
  _section.getSection(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo />
    <div class="py-5" />
    <PagesExperienceBanner :data="experienceBannerData()" />
    <PagesExperienceListExperience :data="experienceListData(_section)" />
  </div>
</template>
