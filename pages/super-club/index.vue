<template>
  <div>
    <AntiSeo />
    <PagesSuperClubBanner :data="superClubBannerData" />
    <PagesSuperClubUpcomingEvents />
    <PagesSuperClubRsvp />
    <PagesSuperClubGallery />
  </div>
</template>

<script setup lang="ts">
import superClubBannerData from "@/components/data/super-club/Banner.json"

useHead({
  bodyAttrs: {
    class: `bd-dark`,
  },
})

onMounted(() => {
  document.documentElement.style.setProperty("--primary", "#EE9522")
})
</script>

<style></style>
