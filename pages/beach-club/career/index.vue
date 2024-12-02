<script setup>
import { careerBannerData } from "@/data/beach-club/career"

const listTab = [
  { name: "All Departement", target: 0 },
  { name: "Office", target: 124 },
  { name: "Venue", target: 132 },
]

throw createError({
  statusCode: 404,
  statusMessage: "Page Not Found",
})
</script>

<template>
  <div>
    <PagesWhatsonBanner :data="careerBannerData(pagedata)" />
    <PagesCareerTab :data="listTab" />
    <PagesCareerList />
  </div>
</template>
